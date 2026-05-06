import { Location } from "@/domain/shared/value-objects/location";
import { POST_TYPE } from "../enums";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";

export interface Post {
  id: string;
  userId: string;

  postType: POST_TYPE;

  location: Location;

  pet: {
    petName: string;
    yearOfBirth?: number;
    sex: PET_SEX;
    breed?: string;
    size?: PET_SIZE;
    color?: string;
    description?: string;
    isSterilized?: boolean;
    isVaccinated?: boolean;
  };

  images: string[];

  commentCount: number;

  createdAt?: Date;
  updatedAt?: Date;
}
