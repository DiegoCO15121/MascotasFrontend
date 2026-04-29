import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";
import { RegisterDataType } from "./registerData";
import { mapToRegisterDTO } from "./register.mapper";
import { RegisterResult } from "@/domain/auth/responses/AuthResponse";

export class RegisterUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(data: RegisterDataType): Promise<RegisterResult> {
    if (data.userType === "person") {
      if (!data.firstName || !data.lastName) {
        throw new Error("Invalid Person Data");
      }
    }

    if (data.userType === "shelter") {
      if (!data.name || !data.description) {
        throw new Error("Invalid Shelter Data");
      }
    }

    const dataMapped = mapToRegisterDTO(data);

    return await this.authRepository.register(dataMapped);
  }
}
