import {
  PET_STAY_LOCATION,
  REQUEST_HOUSING_TYPE,
  REQUEST_STATUS,
} from "../enums";

export interface Adoption {
  status: REQUEST_STATUS;
  housingType: REQUEST_HOUSING_TYPE;
  isOwned: boolean;
  allowsPets?: boolean | null;
  hasChildren: boolean;
  hasAllergies: boolean;
  allergyDetails?: string | null;
  hasOtherPets: boolean;
  otherPetsDetails?: string | null;
  petStayLocation: PET_STAY_LOCATION;
  hoursAlone: number;
  travelPlan: string;
  acceptsFollowUpVisits: boolean;
  createdAt: Date;
}
