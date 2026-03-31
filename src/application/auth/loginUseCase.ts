import { LoginData } from "@/domain/auth/dto";
import { LoginResult } from "@/domain/auth/entities";
import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";


export class LoginUserCase {
  constructor(private authRepository: AuthRepository) {}

   async execute (data: LoginData): Promise<LoginResult> {
    if (!data.email || !data.password) {
      throw new Error("Email and password are required");
    }

    const normalizedEmail = data.email.trim().toLowerCase();
    return await this.authRepository.login(normalizedEmail, data.password);
  }
}
