import { SecureStorage } from "@/core/contracts/secureStorage";
import { LoginData } from "@/domain/auth/dto";
import { LoginResult } from "@/domain/auth/entities";
import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";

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

    await this.secureStorage.setTokens(
      response.accessToken,
      response.refreshToken,
    );
  

    return response;
  }
}
