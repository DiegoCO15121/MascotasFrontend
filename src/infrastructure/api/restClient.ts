import axios from "axios";
import { Platform } from "react-native";
import Constants from "expo-constants";
import { SecureStorage } from "@/core/contracts";

const { apiUrlAndroid, apiUrlIos } = Constants.expoConfig?.extra ?? {};

const baseURL = Platform.OS === "android" ? apiUrlAndroid : apiUrlIos;

export function createHttpClient(secureStorageRepo: SecureStorage) {
  const client = axios.create({ baseURL });

  client.interceptors.request.use(async (config) => {
    const token = await secureStorageRepo.getRefreshToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  return client;
}