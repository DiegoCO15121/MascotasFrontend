import { LoginResult } from "@/domain/auth/responses/AuthResponse";

export function mapLoginResponse(response: any): LoginResult {
  return {
    session: {
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
    },
    userType: response.userType,
  };
}