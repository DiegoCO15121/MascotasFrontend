import { RequestFormType } from "./request.types";

export const RequestFormDefaultValues: RequestFormType = {
  housingType: "",
  isOwned: "",
  allowsPets: "",
  hasChildren: "",

  hasAllergies: "",
  allergyDetails: undefined,
  hasOtherPets: "",
  otherPetsDetails: undefined,

  petStayLocation: "",
  hoursAlone: 0,
  travelPlan: "",
  acceptsFollowUpVisits: false,
};
