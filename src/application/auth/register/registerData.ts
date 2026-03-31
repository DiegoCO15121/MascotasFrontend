import { USER_TYPES, UserType } from "@/domain/auth/entities";

export type RegisterDataType =
  | {
      firstName: string;
      lastName: string;

      userType: typeof USER_TYPES.PERSON;
      email: string;
      password: string;
      phone: string;
      location: {
        latitude: number;
        longitude: number;
      };
    }
  | {
      name: string;
      description: string;

      userType: typeof USER_TYPES.SHELTER;
      email: string;
      password: string;
      phone: string;
      location: {
        latitude: number;
        longitude: number;
      };
    };
