import { RegisterData } from "../dto/RegisterData";
import { User } from "../entities/User";


export interface AuthRepository {
  login(email: string, password: string): Promise<User>;

  register(data: RegisterData): Promise<User>;
}
