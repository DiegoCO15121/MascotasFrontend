import { Location } from "@/domain/shared/value-objects/location";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";
import { POST_TYPE } from "../enums";

export type UpdatePostData = {
  postType?: POST_TYPE;
  petName?: string;
  yearOfBirth?: number;
  sex?: PET_SEX;

  lostPost?: {
    lastSeenDate: string;
    lastSeenTime: string;
    reward?: number;
    additionalInfo?: string;
  };

  size?: PET_SIZE;
  breedId?: string;
  color?: string;
  isSterilized?: boolean;
  isVaccinated?: boolean;
  description?: string;

  location?: Location;
};
