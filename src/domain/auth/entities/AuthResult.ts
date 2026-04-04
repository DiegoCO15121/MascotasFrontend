export interface LoginResult {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenResult {
  accessToken: string;
  refreshToken: string;
}

export interface RegisterResult {
  message: string;
}

export interface VerifyEmailResult {
  message: string
}

export interface ResendVerifyEmailResult {
  message: string
}
