
import { RegisterData } from "@/domain/auth/dto";
import { USER_TYPES } from "@/domain/auth/entities/User";
import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";

export const register = async (
  authRepo: AuthRepository,
  data: RegisterData,
) => {
  if (data.type === USER_TYPES.PERSON) {
    if (!data.firstName || !data.lastName) {
      throw new Error("Invalid Person Data");
    }
  }

  if (data.type === USER_TYPES.SHELTER) {
    if (!data.name || !data.description) {
      throw new Error("Invalid Shelter Data");
    }
  }

  return await authRepo.register(data);
};
