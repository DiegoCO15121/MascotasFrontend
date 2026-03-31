import { UserType } from "@/domain/auth/entities";

export type RegisterFormValuesType = {
  userType: UserType;

  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  profileImageUrl: string;

  firstName: string;
  lastName: string;

  name: string;
  description: string;
  
  location: {
    latitude: number;
    longitude: number;
  };
};
