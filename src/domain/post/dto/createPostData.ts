import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";
import { POST_TYPE } from "../enums";
import { Location } from "@/domain/shared/value-objects/location";

export type CreatePostData = {
  postType: POST_TYPE;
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

  lostPost?: {
    lastSeenDate: string;
    lastSeenTime: string;
    additionalInfo?: string;
    reward?: number | null;
  } | null;
};
