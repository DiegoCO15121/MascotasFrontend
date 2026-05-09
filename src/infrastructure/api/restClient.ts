import axios from "axios";
import { Platform } from "react-native";
import Constants from "expo-constants";
import { SecureStorage, AuthManager } from "@/core/contracts";

const { apiUrlAndroid, apiUrlIos } = Constants.expoConfig?.extra ?? {};

const baseURL = Platform.OS === "android" ? apiUrlAndroid : apiUrlIos;

let authManagerInstance: AuthManager | null = null;
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: any) => void;
}> = [];

const processQueue = (error?: any, token?: string) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
};

export function createHttpClient(secureStorageRepo: SecureStorage) {
  const client = axios.create({ baseURL });

  client.interceptors.request.use(async (config) => {
    const token = await secureStorageRepo.getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      if (error.response?.status === 401 && !originalRequest._retry) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({
              resolve: (token: string) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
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
            throw new Error("No auth manager available to refresh token");
          }

          await authManagerInstance.refreshToken();
          const newToken = await secureStorageRepo.getAccessToken();
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          processQueue(undefined, newToken ?? "");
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