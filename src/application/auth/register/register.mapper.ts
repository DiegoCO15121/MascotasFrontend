import { RegisterData } from "@/domain/auth/dto";
import { RegisterDataType } from "./registerData";

export const mapToRegisterDTO = (data: RegisterDataType): RegisterData => {
  if (data.userType === "person") {
    return {
      userType: "person",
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
    userType: "shelter",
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
