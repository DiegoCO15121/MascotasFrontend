import { User } from "../entites";

export interface UserRepository {
  getById(id: string): Promise<User>;
  update(user: string): Promise<User>;
}
