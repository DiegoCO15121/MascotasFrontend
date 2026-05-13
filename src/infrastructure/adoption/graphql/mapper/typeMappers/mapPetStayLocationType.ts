import { PET_STAY_LOCATION } from "@/domain/adoption/enums";
import { PetStayLocatioin } from "@/infrastructure/graphql/generated/graphql";

export const mapPetStayLocationType = (type: PET_STAY_LOCATION): PetStayLocatioin => {
    switch (type) {
        case PET_STAY_LOCATION.GARDEN:
          return PetStayLocatioin.Garden;
    
        case PET_STAY_LOCATION.INDOOR:
          return PetStayLocatioin.Indoor;
    
        case PET_STAY_LOCATION.PATIO:
          return PetStayLocatioin.Patio;
    
        default:
          throw new Error("invalid type");
      }
}