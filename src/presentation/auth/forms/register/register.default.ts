import { USER_TYPES } from "@/domain/auth/entities/User";

export const registerDefaultValues = {
  userType: USER_TYPES.PERSON,

  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
  profileImageUrl: "",

  firstName: "",
  lastName: "",

  name: "",
  description: "",

  location: {
    /* latitude: 17.074145120215753,
    longitude: -96.72309607023104 */
  }
};
