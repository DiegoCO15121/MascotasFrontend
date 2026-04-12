export interface AuthManager {
    refreshToken() : Promise<void> 
}