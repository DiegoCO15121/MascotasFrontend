import { PET_STAY_LOCATION, REQUEST_HOUSING_TYPE, REQUEST_STATUS } from "../enums";

export type CreateAdoptionRequestData = {
  status: REQUEST_STATUS;
  housingType: REQUEST_HOUSING_TYPE;
  isOwned: boolean;
  allowsPets: boolean;
  hasChildren: boolean;
  hasAllergies: boolean;
  allergyDetails: string;
  hasOtherPets: boolean;
  otherPetsDetails: string;
  petStayLocation: PET_STAY_LOCATION;
  hoursAlone: number;
  travelPlan: string;
  acceptsFollowUpVisits: boolean;
};
