import { SecureStorage } from "@/core/contracts/secureStorage";
import { LoginData } from "@/domain/auth/dto";
import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";
import { LoginResult } from "@/domain/auth/responses/AuthResponse";
import { mapLoginResponse } from "./mapper";

export class LoginUseCase {
  constructor(
    private authRepository: AuthRepository,
    private secureStorage: SecureStorage,
  ) {}

  async execute(data: LoginData): Promise<LoginResult> {
    if (!data.email || !data.password) {
      throw new Error("Email and password are required");
    }

    const normalizedEmail = data.email.trim().toLowerCase();
    const response = await this.authRepository.login(
      normalizedEmail,
      data.password,
    );

    const responseMapped = mapLoginResponse(response)

    const {session, userType} = responseMapped

    await this.secureStorage.setTokens(
      session.accessToken,
      session.refreshToken
    );
  

    return response;
  }
}
