import { Adoption } from "../entity/Adoption";

export type CreateAdoptionRequestData = Omit<Adoption, 'status' | 'createdAt'> 
