import { RegisterData } from "@/domain/dto/RegisterData";
import { USER_TYPES } from "@/domain/entites";
import { AuthRepository } from "@/domain/repositories/AuthRepository";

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
