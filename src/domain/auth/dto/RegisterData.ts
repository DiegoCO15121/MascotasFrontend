import { Location } from "@/domain/shared/value-objects/location";
import { USER_TYPES } from "../../user/enums/User";

export type RegisterData =
  | {
      userType: typeof USER_TYPES.PERSON;
      email: string;
      password: string;
      phone: string;
      location: Location;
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
      location: Location;
      shelter: {
        name: string;
        description: string;
      };
    };
