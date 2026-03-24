import { Location, USER_TYPES } from "../entites";

export type RegisterData =
  | {
      type: typeof USER_TYPES.PERSON;
      email: string;
      password: string;
      phone: string;
      profileImageUrl: string;
      location: Location;
      firstName: string;
      lastName: string;
    }
  | {
      type: typeof USER_TYPES.SHELTER;
      email: string;
      password: string;
      phone: string;
      profileImageUrl: string;
      location: Location;
      name: string;
      description: string;
    };
