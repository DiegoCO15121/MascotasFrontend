import { Coordinates } from "@/domain/shared/value-objects/Coordinates";
import { USER_TYPES } from "../entities/User";

export type RegisterData =
  | {
      type: typeof USER_TYPES.PERSON;
      email: string;
      password: string;
      phone: string;
      profileImageUrl: string;
      location: Coordinates;
      firstName: string;
      lastName: string;
    }
  | {
      type: typeof USER_TYPES.SHELTER;
      email: string;
      password: string;
      phone: string;
      profileImageUrl: string;
      location: Coordinates;
      name: string;
      description: string;
    };
