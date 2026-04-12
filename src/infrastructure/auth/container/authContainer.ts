import { RegisterUseCase } from "@/application/auth/register/registerUseCase";
import { AuthRepositoryImpl } from "../repositories/AuthRepositoryImpl";
import { LoginUseCase } from "@/application/auth/loginUseCase";
import { RefreshSessionUseCase } from "@/application/auth/refreshSessionUseCase";
import { LogOutUseCase } from "@/application/auth/logOutUseCase";
import { VerifyEmailUseCase } from "@/application/auth/verfiy-email/verifyEmailUseCase";
import { ResendVerifyEmailUseCase } from "@/application/auth/verfiy-email/resendVerifyEmailUseCase";
import { SecureStorageImpl } from "@/infrastructure/storage/SecureStorageImpl";
import { AuthManagerImpl } from "@/application/auth/AuthManager";

export const createAuthContainer = () => {
  const authRepository = new AuthRepositoryImpl();
  const secureStorage = new SecureStorageImpl();

  const refreshSessionUseCase = new RefreshSessionUseCase(
    authRepository,
    secureStorage
  );

  return {
    registerUseCase: new RegisterUseCase(authRepository),
    loginUseCase: new LoginUseCase(authRepository, secureStorage),
    refreshSessionUseCase,
    logOutUseCase: new LogOutUseCase(authRepository), // aun falta inyectar el secureStorage
    verifyEmailUseCase: new VerifyEmailUseCase(authRepository),
    resendVerifyEmailUseCase: new ResendVerifyEmailUseCase(authRepository),
    authManager: new AuthManagerImpl(refreshSessionUseCase)
  };
};
