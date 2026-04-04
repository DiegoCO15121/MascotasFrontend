import { ResendVerifyEmailResult } from "@/domain/auth/entities";
import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";

export class ResendVerifyEmailUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(email: string): Promise<ResendVerifyEmailResult> {
    if (!email) throw new Error("Invalid Data");

    return this.authRepository.resendVerifyEmail(email);
  }
}
