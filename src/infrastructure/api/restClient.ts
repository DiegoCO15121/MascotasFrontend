import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";

import { Platform } from "react-native";
import Constants from "expo-constants";

import { SecureStorage, AuthManager } from "@/core/contracts";

const { apiUrlAndroid, apiUrlIos } = Constants.expoConfig?.extra ?? {};

const baseURL = Platform.OS === "android" ? apiUrlAndroid : apiUrlIos;
console.log(baseURL)

let authManagerInstance: AuthManager | null = null;

let isRefreshing = false;

let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else if (token) {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

export function createHttpClient(
  secureStorageRepo: SecureStorage,
): AxiosInstance {
  const client = axios.create({
    baseURL,
    timeout: 10000,
  });

  const refreshClient = axios.create({
    baseURL,
    timeout: 10000,
  });

  client.interceptors.request.use(
    async (
      config: InternalAxiosRequestConfig,
    ): Promise<InternalAxiosRequestConfig> => {
      const token = await secureStorageRepo.getAccessToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
  );

  client.interceptors.response.use(
    (response) => response,

    async (error: AxiosError<any>) => {
      const originalRequest: any = error.config;

      if (error.response?.status !== 401) {
        return Promise.reject(error);
      }

      if (originalRequest._retry) {
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: async (token: string) => {
              try {
                originalRequest.headers.Authorization = `Bearer ${token}`;

                const response = await client(originalRequest);

                resolve(response);
              } catch (err) {
                reject(err);
              }
            },

            reject,
          });
        });
      }

      originalRequest._retry = true;

      isRefreshing = true;

      try {
        const refreshToken = await secureStorageRepo.getRefreshToken();

        const response = await refreshClient.post("/auth/refresh", {
          refreshToken,
        });

        const { accessToken: newAccessToken, refreshToken: newRefreshToken } =
          response.data;

        await secureStorageRepo.setTokens(newAccessToken, newRefreshToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        processQueue(null, newAccessToken);

        return client(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);

        await secureStorageRepo.clearTokens();

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    },
  );

  return client;
}

export function setAuthManager(authManager: AuthManager) {
  authManagerInstance = authManager;
}
