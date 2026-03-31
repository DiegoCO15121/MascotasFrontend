import { RegisterData } from "../dto/RegisterData";
import { LoginResult, RefreshTokenResult, RegisterResult } from "../entities";


export interface AuthRepository {
  login(email: string, password: string): Promise<LoginResult>;

  register(data: RegisterData): Promise<RegisterResult>;

  refreshToken(token: string): Promise<RefreshTokenResult>

  logOut(token: string): Promise<String>
}
