import { RegisterData } from "../dto/RegisterData";
import {
  LoginResult,
  RefreshTokenResult,
  RegisterResult,
  ResendVerifyEmailResult,
  VerifyEmailResult,
} from "../entities";

export interface AuthRepository {
  login(email: string, password: string): Promise<LoginResult>;

  register(data: RegisterData): Promise<RegisterResult>;

  refreshToken(token: string): Promise<RefreshTokenResult>;

  logOut(token: string): Promise<String>;

  verifyEmail(email: string, token: string): Promise<VerifyEmailResult>;

  resendVerifyEmail(email: string): Promise<ResendVerifyEmailResult>;
}
