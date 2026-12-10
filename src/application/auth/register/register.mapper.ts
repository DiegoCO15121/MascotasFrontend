import { RegisterData } from "@/domain/auth/dto";
import { USER_TYPES } from "@/domain/user/enums/User";
import { RegisterDataType } from "./registerData";

export const mapToRegisterDTO = (data: RegisterDataType): RegisterData => {
  if (data.userType === "person") {
    return {
      userType: USER_TYPES.PERSON,
      person: {
        firstName: data.firstName,
        lastName: data.lastName,
      },
      email: data.email.trim().toLowerCase(),
      password: data.password,
      phone: data.phone,
      location: data.location,
    };
  }

  return {
    userType: USER_TYPES.SHELTER,
    shelter: {
      name: data.name,
      description: data.description,
    },
    email: data.email.trim().toLowerCase(),
    password: data.password,
    phone: data.phone,
    location: data.location,
  };
};
