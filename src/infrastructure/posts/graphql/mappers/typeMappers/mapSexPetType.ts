import { PET_SEX } from "@/domain/shared/value-objects/pet";
import { PetSex } from "@/infrastructure/graphql/generated/graphql";

export const mapPetSexType = (type: PET_SEX): PetSex => {
  switch (type) {
    case PET_SEX.MALE:
      return PetSex.Male;

    case PET_SEX.FEMALE:
      return PetSex.Female;

    default:
      throw new Error(`Invalid pet sex: ${type}`);
  }
};

export const mapPetSexTypeOptional = (
  type?: PET_SEX
): PetSex | undefined => {
  if (!type) return undefined;

  return mapPetSexType(type);
};