import { PET_SIZE } from "@/domain/shared/value-objects/pet";
import { PetSize } from "@/infrastructure/graphql/generated/graphql";

export const mapSizeType = (type: PET_SIZE): PetSize => {
  switch (type) {
    case PET_SIZE.SMALL:
      return PetSize.Small;

    case PET_SIZE.MEDIUM:
      return PetSize.Medium;

    case PET_SIZE.LARGE:
      return PetSize.Large;

    case PET_SIZE.EXTRA_LARGE:
      return PetSize.ExtraLarge;

    default:
      throw new Error(`Invalid pet size: ${type}`);
  }
};

export const mapSizeTypeOptional = (
  type?: PET_SIZE
): PetSize | undefined => {
  if (!type) return undefined;

  return mapSizeType(type);
};