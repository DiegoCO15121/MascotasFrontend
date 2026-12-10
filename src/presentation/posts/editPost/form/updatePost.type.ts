import { BREED_SPECIE } from "@/domain/breed/enum";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";

export type UpdatePostFormValuesType = {
  specie: BREED_SPECIE;
  petName: string;
  yearOfBirth: string;
  sex: PET_SEX;

  breedId: string;
  breedName: string;
  size: PET_SIZE;
  color: string;
  isSterilized: string;
  isVaccinated: string;

  description: string;
  imagesUrl: string[];
  location: {
    latitude: number;
    longitude: number;
  };

  lastSeenTime?: Date;
  lastSeenDate?: Date;
  reward?: string | null;
  additionalInfo?: string;
};
