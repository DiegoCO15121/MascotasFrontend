import { SecureStorage } from "@/core/contracts";
import * as SecureStore from "expo-secure-store";

export class SecureStorageImpl implements SecureStorage {
  async getAccessToken(): Promise<string | null> {
    return SecureStore.getItemAsync("access_token");
  }

  async getRefreshToken(): Promise<string | null> {
    return SecureStore.getItemAsync("refresh_token");
  }

  async setTokens(accessToken: string, refreshToken: string): Promise<void> {
    await Promise.all([
      SecureStore.setItemAsync("access_token", accessToken),
      SecureStore.setItemAsync("refresh_token", refreshToken),
    ]);
  }

  async clearTokens(): Promise<void> {
    await Promise.all([
      SecureStore.deleteItemAsync("access_token"),
      SecureStore.deleteItemAsync("refresh_token"),
    ]);
  }

  async setUserType(userType: string): Promise<void> {
    await SecureStore.setItemAsync('userType', userType )
  }

  async setUserId(userId: string) : Promise<void> {
    await SecureStore.setItemAsync('userId', userId)
  }
}
