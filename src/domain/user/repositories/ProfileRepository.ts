import { PersonProfile, ShelterProfile } from "../entities";

export interface ProfileRepository {
  getPersonProfile(userId: string): Promise<PersonProfile>;
  getShelterProfile(userId: string): Promise<ShelterProfile>;

  updatePersonProfile(profile: PersonProfile): Promise<void>;
  updateShelterProfile(profile: ShelterProfile): Promise<void>;
}
