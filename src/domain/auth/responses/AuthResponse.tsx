import { Auth } from "../entities";

export interface RegisterResult {
  message: string;
}

export interface VerifyEmailResult {
  message: string;
}

export interface ResendVerifyEmailResult {
  message: string;
}

export interface LoginResult {
  tokens: Auth;
  userType: string;
}
