import { RegisterUseCase } from "@/application/auth/register/registerUseCase";
import { AuthRepositoryImpl } from "../repositories/AuthRepositoryImpl";
import { LoginUserCase } from "@/application/auth/loginUseCase";
import { RefreshSessionUseCase } from "@/application/auth/refreshSessionUseCase";
import { LogOutUseCase } from "@/application/auth/logOutUseCase";

const authRespository = new AuthRepositoryImpl();

export const registerUseCase = new RegisterUseCase(authRespository);
export const loginUseCase = new LoginUserCase(authRespository);
export const refreshSessionUseCase = new RefreshSessionUseCase(authRespository);
export const logOutUseCase = new LogOutUseCase(authRespository);
