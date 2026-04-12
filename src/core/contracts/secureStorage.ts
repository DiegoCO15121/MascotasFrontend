export interface SecureStorage {
    getAccessToken() : Promise<string | null>
    getRefreshToken() : Promise<string | null>
    setTokens(accessToken: string, refreshToken: string) : Promise<void>
    clearTokens() : Promise<void>
}