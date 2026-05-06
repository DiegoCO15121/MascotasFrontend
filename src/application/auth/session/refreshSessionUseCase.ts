import { SecureStorage } from "@/core/contracts/secureStorage";
import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";

export class RefreshSessionUseCase {
  constructor(
    private authRepository: AuthRepository,
    private secureStorage: SecureStorage,
  ) {}

  async execute() {
    const refreshToken = await this.secureStorage.getRefreshToken();

    if (!refreshToken) {
      throw new Error("No refresh Token");
    }

    const tokens = await this.authRepository.refreshToken(refreshToken);
    console.log(tokens)

    await this.secureStorage.setTokens(tokens.accessToken, tokens.refreshToken);
  }
}
