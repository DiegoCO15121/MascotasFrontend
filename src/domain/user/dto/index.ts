import { PersonProfile, ShelterProfile } from "@/domain/user";

export type UpdatePersonProfileDto = Omit<PersonProfile, 'id' | 'profileImageUrl'>
export type UpdateShelterProfileDto = Omit<ShelterProfile, 'id' | 'profileImageUrl'>