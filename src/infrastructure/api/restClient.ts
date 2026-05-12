import axios, { InternalAxiosRequestConfig } from "axios";
import { Platform } from "react-native";
import Constants from "expo-constants";
import { SecureStorage, AuthManager } from "@/core/contracts";

const { apiUrlAndroid, apiUrlIos } = Constants.expoConfig?.extra ?? {};
const baseURL = Platform.OS === "android" ? apiUrlAndroid : apiUrlIos;

const SKIP_REFRESH_URLS = ["/auth/refresh", "/auth/login"];

let authManagerInstance: AuthManager | null = null;

type ExtendedConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
  _tokenAlreadySet?: boolean;
};

export function createHttpClient(secureStorageRepo: SecureStorage) {
  let isRefreshing = false;
  let failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: any) => void;
  }> = [];

  const processQueue = (error?: any, token?: string) => {
    failedQueue.forEach((prom) => {
      error ? prom.reject(error) : prom.resolve(token!);
    });
    failedQueue = [];
  };

  const client = axios.create({ baseURL });

  client.interceptors.request.use(async (config: ExtendedConfig) => {
    if (config._tokenAlreadySet) return config;

    const token = await secureStorageRepo.getAccessToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;

    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config as ExtendedConfig;
      const requestUrl = originalRequest.url ?? "";

      const isAuthRoute = SKIP_REFRESH_URLS.some((route) =>
        requestUrl.includes(route)
      );

      if (error.response?.status === 401 && !originalRequest._retry && !isAuthRoute) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({
              resolve: (token) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                originalRequest._tokenAlreadySet = true;
                resolve(client(originalRequest));
              },
              reject,
            });
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          if (!authManagerInstance) {
            throw new Error("AuthManager not set");
          }

          await authManagerInstance.refreshToken();

          const newToken = await secureStorageRepo.getAccessToken();
          if (!newToken) throw new Error("No token after refresh");

          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          originalRequest._tokenAlreadySet = true;

          processQueue(undefined, newToken);
          return client(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError);
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    }
  );

  return client;
}

export function setAuthManager(authManager: AuthManager) {
  authManagerInstance = authManager;
}