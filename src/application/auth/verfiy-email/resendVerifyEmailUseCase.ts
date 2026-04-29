import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";
import { ResendVerifyEmailResult } from "@/domain/auth/responses/AuthResponse";

export class ResendVerifyEmailUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(email: string): Promise<ResendVerifyEmailResult> {
    if (!email) throw new Error("Invalid Data");

    return this.authRepository.resendVerifyEmail(email);
  }
}
