import { SecureStorageImpl } from "@/infrastructure/storage/SecureStorageImpl";
import { AuthRepositoryImpl } from "../repositories/AuthRepositoryImpl";
import {
  AuthManagerImpl,
  LoginUseCase,
  LogOutUseCase,
  RefreshSessionUseCase,
  RegisterUseCase,
  ResendVerifyEmailUseCase,
  VerifyEmailUseCase,
} from "@/application/auth";
import { restClient } from "@/infrastructure/api/restClient";

export const createAuthContainer = () => {
  const authRepository = new AuthRepositoryImpl(restClient);
  const secureStorage = new SecureStorageImpl();

  const refreshSessionUseCase = new RefreshSessionUseCase(
    authRepository,
    secureStorage,
  );

  return {
    registerUseCase: new RegisterUseCase(authRepository),
    loginUseCase: new LoginUseCase(authRepository, secureStorage),
    refreshSessionUseCase,
    logOutUseCase: new LogOutUseCase(authRepository, secureStorage),
    verifyEmailUseCase: new VerifyEmailUseCase(authRepository),
    resendVerifyEmailUseCase: new ResendVerifyEmailUseCase(authRepository),
    authManager: new AuthManagerImpl(refreshSessionUseCase),
  };
};
