import { Coordinates } from "@/domain/shared/value-objects/Coordinates";
import { USER_TYPES } from "../entities/User";

export type RegisterData =
  | {
      userType: typeof USER_TYPES.PERSON;
      email: string;
      password: string;
      phone: string;
      location: Coordinates;
      person: {
        firstName: string;
        lastName: string;
      };
    }
  | {
      userType: typeof USER_TYPES.SHELTER;
      email: string;
      password: string;
      phone: string;
      location: Coordinates;
      shelter: {
        name: string;
        description: string;
      };
    };
