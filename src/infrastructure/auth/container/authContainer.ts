import { SecureStorage } from "@/core/contracts";
import { AxiosInstance } from "axios";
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

export const createAuthContainer = ({
  httpClient,
  secureStorageRepository,
}: {
  httpClient: AxiosInstance;
  secureStorageRepository: SecureStorage;
}) => {
  const authRepository = new AuthRepositoryImpl(httpClient);

  const refreshSessionUseCase = new RefreshSessionUseCase(
    authRepository,
    secureStorageRepository,
  );

  const authManager = new AuthManagerImpl(refreshSessionUseCase);

  return {
    authRepository,
    refreshSessionUseCase,
    authManager,

    registerUseCase: new RegisterUseCase(authRepository),
    loginUseCase: new LoginUseCase(authRepository, secureStorageRepository),
    logOutUseCase: new LogOutUseCase(authRepository, secureStorageRepository),
    verifyEmailUseCase: new VerifyEmailUseCase(authRepository),
    resendVerifyEmailUseCase: new ResendVerifyEmailUseCase(authRepository),
  };
};
