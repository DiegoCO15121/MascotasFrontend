export const USER_TYPES = {
  PERSON: "person",
  SHELTER: "shelter",
} as const;

export type UserType = (typeof USER_TYPES)[keyof typeof USER_TYPES];

export interface User {
  email: string;
  phone: string;
  profileImageUrl: string;
  userType: UserType;
}
