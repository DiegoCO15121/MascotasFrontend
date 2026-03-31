import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";

export class RefreshSessionUseCase {
  constructor(private authRepository: AuthRepository) {}

  async excute(token: string) {
    if (!token) {
      throw new Error("Invalid Token");
    }

    return this.authRepository.logOut(token);
  }
}
