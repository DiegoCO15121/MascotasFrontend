import { PET_STAY_LOCATION, REQUEST_HOUSING_TYPE } from "@/domain/adoption/enums";

export type RequestFormType = {
  housingType: REQUEST_HOUSING_TYPE | string;
  isOwned: string;
  allowsPets?: string;
  hasChildren: string;

  hasAllergies: string;
  allergyDetails?: string;
  hasOtherPets: string;
  otherPetsDetails?: string;

  petStayLocation: PET_STAY_LOCATION | string;
  hoursAlone: number;
  travelPlan: string;
  acceptsFollowUpVisits: boolean ;
};
