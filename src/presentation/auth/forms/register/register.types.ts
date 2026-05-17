import { USER_TYPES } from "@/domain/user/enums/User";


export type RegisterFormValuesType = {
  userType: USER_TYPES;

  email: string;
  password: string;
  confirmPassword: string;
  phone: string;

  firstName: string;
  lastName: string;

  name: string;
  description: string;
  
  location: {
    latitude: number;
    longitude: number;
  };
};
