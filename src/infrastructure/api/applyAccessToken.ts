import { InternalAxiosRequestConfig } from "axios";

export const applyAccessToken = (
  config: InternalAxiosRequestConfig,
  accessToken: string | null,
): InternalAxiosRequestConfig => {
  if (accessToken && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
};
