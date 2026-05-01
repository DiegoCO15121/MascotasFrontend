import { Location } from "@/domain/shared/value-objects/location";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";

export type UpdatePostData = {
  petName: string;
  yearOfBirth: number;
  sex: PET_SEX;
  breedId: string;
  location: Location;
  size: PET_SIZE;
  description: string;
  color: string;
  isSterilized: boolean;
  isVaccinated: boolean;
};
