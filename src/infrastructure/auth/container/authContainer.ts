import { RegisterUseCase } from "@/application/auth/register/registerUseCase";
import { AuthRepositoryImpl } from "../repositories/AuthRepositoryImpl";
import { LoginUserCase } from "@/application/auth/loginUseCase";
import { RefreshSessionUseCase } from "@/application/auth/refreshSessionUseCase";
import { LogOutUseCase } from "@/application/auth/logOutUseCase";
import { VerifyEmailUseCase } from "@/application/auth/verfiy-email/verifyEmailUseCase";
import { ResendVerifyEmailUseCase } from "@/application/auth/verfiy-email/resendVerifyEmailUseCase";

const authRespository = new AuthRepositoryImpl();

export const registerUseCase = new RegisterUseCase(authRespository);
export const loginUseCase = new LoginUserCase(authRespository);
export const refreshSessionUseCase = new RefreshSessionUseCase(authRespository);
export const logOutUseCase = new LogOutUseCase(authRespository);
export const verifyEmailUseCase = new VerifyEmailUseCase(authRespository);
export const resendVerifyEmailUseCase = new ResendVerifyEmailUseCase(authRespository);
