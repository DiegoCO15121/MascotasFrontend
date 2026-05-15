import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";
import { Adoption } from "../entity/Adoption";

export type AdoptionRequestDetailResponseType = Adoption & {
  id: string;

  requesterUser: {
    id: string;
    email: string;
    phone: string;
    profileImageUrl: string;
    person?: {
      firstName: string;
      lastName: string;
    } | null;
    shelter?: {
      name: string;
      description: string;
    } | null;
  };

  petPost: {
    images: { url: string }[];

    user: {
      email: string;
      phone: string;
      profileImageUrl: string;

      person: {
        firstName: string;
        lastName: string;
      } | null;

      shelter: {
        name: string;
        description: string;
      } | null;
    };

    location: {
      latitude: number;
      longitude: number;
    };
    petName: string;
    yearOfBirth: number;
    sex: PET_SEX;
    breed: {
      name: string;
      specie: string;
    };
    size: PET_SIZE;
    description: string;
    color: string;
    isSterilized: boolean;
    isVaccinated: boolean;
  };
};
