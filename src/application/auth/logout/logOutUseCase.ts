import { SecureStorage } from "@/core/contracts/secureStorage";
import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";

export class LogOutUseCase {
  constructor(
    private authRepository: AuthRepository,
    private secureStoreRepository: SecureStorage,
  ) {}

  async excute() {

    const token = await this.secureStoreRepository.getAccessToken()

    console.log('Desde USECASE',token)
    
    if (!token) {
      throw new Error("Invalid Token");
    }

    await this.secureStoreRepository.clearTokens()

    return this.authRepository.logOut(token);
  }
}
