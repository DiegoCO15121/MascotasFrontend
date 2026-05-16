export interface SecureStorage {
  getAccessToken(): Promise<string | null>;
  getRefreshToken(): Promise<string | null>;
  setTokens(accessToken: string, refreshToken: string): Promise<void>;
  clearTokens(): Promise<void>;
  setUserType(userType: string): Promise<void>;
  setUserId(userId: string): Promise<void>;
}
