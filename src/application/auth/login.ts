import { LoginData } from "@/domain/auth/dto";
import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";

export const login = async (authRepo: AuthRepository, data: LoginData) => {
  if (!data.email || !data.password) {
    throw new Error("Email and password are required");
  }

  const normalizedEmail = data.email.trim().toLowerCase();
  return await authRepo.login(normalizedEmail, data.password);
};
