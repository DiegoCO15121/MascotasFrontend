import { VerifyEmailResult } from "@/domain/auth/entities";
import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";

export class VerifyEmailUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(email: string, token: string): Promise<VerifyEmailResult> {
    if (!email || !token) throw new Error("Invalid Data");

    return this.authRepository.verifyEmail(email, token);
  }
}
