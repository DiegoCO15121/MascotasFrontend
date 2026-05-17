import { UpdatePersonProfileDto, UpdateShelterProfileDto } from "../dto";
import { PersonProfile, ShelterProfile } from "../entities";

export interface ProfileRepository {
  getPersonProfile(userId: string): Promise<PersonProfile>;
  getShelterProfile(userId: string): Promise<ShelterProfile>;

  updatePersonProfile(profile: UpdatePersonProfileDto): Promise<void>;
  updateShelterProfile(profile: UpdateShelterProfileDto): Promise<void>;
}
