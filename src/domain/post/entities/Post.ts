import { Location } from "@/domain/shared/value-objects/location";
import { POST_TYPE } from "../enums";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";
import { BREED_SPECIE } from "@/domain/breed/enum";

export interface Post {
  id: string;

  postType: POST_TYPE;

  location: Location;

  pet: {
    petName: string;
    yearOfBirth?: number;
    sex: PET_SEX;

    breed: {
      name: string;
      specie: BREED_SPECIE;
      id: string;
    };

    size?: PET_SIZE;
    color?: string;
    description?: string;
    isSterilized?: boolean;
    isVaccinated?: boolean;
  };

  images: string[];

  commentCount: number;

  lostPost?: {
    lastSeenDate: string;
    lastSeenTime: string;
    additionalInfo?: string;
    reward?: number;
  } | null;
}
