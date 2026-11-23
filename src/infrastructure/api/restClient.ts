import axios from "axios";
import { Platform } from "react-native";
import Constants from "expo-constants";
import { SecureStorage, AuthManager } from "@/core/contracts";
import { applyAccessToken } from "./applyAccessToken";

const { apiUrlAndroid, apiUrlIos } = Constants.expoConfig?.extra ?? {};

const baseURL = Platform.OS === "android" ? apiUrlAndroid : apiUrlIos;

let authManagerInstance: AuthManager | null = null;

export function createHttpClient(secureStorageRepo: SecureStorage) {
  const client = axios.create({
    baseURL,
    timeout: 15000,
  });

  client.interceptors.request.use(async (config) => {
    const token = await secureStorageRepo.getAccessToken();
    return applyAccessToken(config, token);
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

      const authManager = authManagerInstance;
      const canRefresh =
        error.response?.status === 401 &&
        originalRequest &&
        !originalRequest._retry &&
        originalRequest.url !== "/auth/refresh" &&
        authManager;

      if (canRefresh) {
        originalRequest._retry = true;

        try {
          await authManager.refreshToken();
          const newToken = await secureStorageRepo.getAccessToken();

          if (newToken) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }

          return client(originalRequest);
        } catch (refreshError) {
          return Promise.reject(refreshError);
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
