import { PETS_SEX, PETS_SIZE } from "@/domain/pets/entities/Pets";
import { POST_TYPE } from "@/domain/post/entities/Post";

export type CreatePostFormValuesType = {
  postType: POST_TYPE;
  petName: string;
  yearOfBirth: string;
  sex: PETS_SEX;

  breedId: number;
  size: PETS_SIZE;
  color: string;
  isSterilized: string;
  isVaccinated: string;

  description: string;
  imageUrl: string[]
  location: {
    latitude: number;
    longitude: number;
  };
};
