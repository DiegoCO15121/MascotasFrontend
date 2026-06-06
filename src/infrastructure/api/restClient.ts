import axios from "axios";
import { Platform } from "react-native";
import Constants from "expo-constants";
import { SecureStorage, AuthManager } from "@/core/contracts";

const { apiUrlAndroid, apiUrlIos } = Constants.expoConfig?.extra ?? {};

const baseURL = Platform.OS === "android" ? apiUrlAndroid : apiUrlIos;

let authManagerInstance: AuthManager | null = null;
let isRefreshing = false;
let failedQueue: Array<(value?: any) => void> = [];

const processQueue = (error?: any) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom(error);
    } else {
      prom();
    }
  });
  failedQueue = [];
};

export function createHttpClient(secureStorageRepo: SecureStorage) {
  const client = axios.create({
    baseURL,
    timeout: 15000,
  });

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

      if (!error.response) {
        return Promise.reject(
          new Error("Sin conexión o el servidor tardó demasiado en responder")
        );
      }

      if (error.response?.status === 401 && !originalRequest._retry) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push(() => resolve(client(originalRequest)));
            failedQueue.push(reject);
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          if (authManagerInstance) {
            await authManagerInstance.refreshToken();
            const newToken = await secureStorageRepo.getAccessToken();
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            processQueue();
            return client(originalRequest);
          }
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