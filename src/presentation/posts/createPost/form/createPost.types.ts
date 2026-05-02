import { POST_TYPE } from "@/domain/post/enums";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";

export type CreatePostFormValuesType = {
  postType: POST_TYPE;
  petName: string;
  yearOfBirth: string;
  sex: PET_SEX;

  breedId: number;
  size: PET_SIZE;
  color: string;
  isSterilized: string;
  isVaccinated: string;

  description: string;
  imageUrl: string[];
  location: {
    latitude: number;
    longitude: number;
  };
};
