import { USER_TYPES } from "@/domain/entites";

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
