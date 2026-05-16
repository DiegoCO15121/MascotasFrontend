import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";
import { Adoption } from "../entity/Adoption";

export type AdoptionRequestDetailResponseType = Adoption & {
  id: string;

  requesterUser: {
    id: string;
    email: string;
    phone: string;
    profileImageUrl?: string | null;
    person?: {
      firstName: string;
      lastName: string;
    } | null;
    shelter?: {
      name: string;
      description: string;
    } | null;

    location: {
      latitude: number;
      longitude: number;
    };
  };

  petPost: {
    images?: string[];

    user: {
      email: string;
      phone: string;
      profileImageUrl?: string | null;

      person: {
        firstName?: string | null;
        lastName?: string | null;
      } | null;

      shelter: {
        name?: string | null;
        description?: string | null;
      } | null;
    };

    location: {
      latitude: number;
      longitude: number;
    };

    petName?: string | null;
    yearOfBirth?: number | null;
    sex: PET_SEX;
    breed: {
      name?: string | null;
      specie?: string | null;
    };

    size: PET_SIZE;
    description?: string | null;
    color: string;
    isSterilized: boolean;
    isVaccinated: boolean;
  };
};
