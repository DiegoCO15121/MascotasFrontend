import { UserType } from "@/domain/profile/entities/entites";

export type RegisterFormValuesType = {
  type: UserType;

  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  profileImageUrl: string;

  firstName: string;
  lastName: string;

  name: string;
  description: string;

  latitude: number;
  longitude: number;
  address: string;
};
