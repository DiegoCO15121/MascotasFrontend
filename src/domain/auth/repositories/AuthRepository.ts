import { RegisterData } from "../dto/RegisterData";
import { Auth } from "../entities";
import {
  LoginResult,
  RegisterResult,
  ResendVerifyEmailResult,
  VerifyEmailResult,
} from "../responses/AuthResponse";

export interface AuthRepository {
  login(email: string, password: string): Promise<LoginResult>;

  register(data: RegisterData): Promise<RegisterResult>;

  refreshToken(token: string): Promise<Auth>;

  logOut(token: string): Promise<String>;

  verifyEmail(email: string, token: string): Promise<VerifyEmailResult>;

  resendVerifyEmail(email: string): Promise<ResendVerifyEmailResult>;
}
