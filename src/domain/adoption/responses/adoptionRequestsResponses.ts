import { BREED_SPECIE } from "@/domain/breed/enum";
import { REQUEST_STATUS } from "../enums";

export type AdoptionRequestDataResponseType = {
  id: string;
  status: REQUEST_STATUS;
  createdAt: Date;

  petPost: {
    user: {
      person: {
        firstName: string;
        lastName: string;
      } | null;

      shelter: {
        name: string;
        description: string;
      } | null;

      profileImageUrl: string;
    };

    petName?: string | null;
    yearOfBirth?: number | null;
    breed?: {
      name?: string;
      specie?: string;
    };
  };

  requesterUser: {
    person?: {
      firstName: string;
      lastName: string;
    };
    shelter?: {
      name: string;
      description: string;
    };
    profileImageUrl: string;
  };
};

export type AdoptionResquestsResponseType = {
  hasNextPage: boolean;
  cursor?: string | null;

  data: AdoptionRequestDataResponseType[];
};
