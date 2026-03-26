import { USER_TYPES } from "@/domain/auth/entities/User";

export const registerDefaultValues = {
  type: USER_TYPES.PERSON,

  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
  profileImageUrl: "",

  firstName: "",
  lastName: "",

  name: "",
  description: "",

  latitude: 0,
  longitude: 0,
  address: "",
};
