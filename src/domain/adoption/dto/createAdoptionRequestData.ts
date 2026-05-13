import { Adoption } from "../entity/Adoption";
import { PET_STAY_LOCATION, REQUEST_HOUSING_TYPE, REQUEST_STATUS } from "../enums";

export type CreateAdoptionRequestData = Omit<Adoption, 'status' | 'createdAt'> 
