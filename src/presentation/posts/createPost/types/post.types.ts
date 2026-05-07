import { POST_TYPE } from "@/domain/post/enums";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";

export type PostDataType = {
  postType: POST_TYPE;
  petName: string;
  yearOfBirth: number;
  sex: PET_SEX;

  breedId: string;
  size: PET_SIZE;
  color: string;
  isSterilized: boolean;
  isVaccinated: boolean;

  description: string;
  location: {
    latitude: number;
    longitude: number;
  };

  lastSeenTime: string;
  additionalInfo: string;
  reward: number;
  lastSeenDate: string;
};
