import { PET_SIZE } from "@/domain/shared/value-objects/pet";

export const translatePetSize = (size: PET_SIZE) => {
  switch (size) {
    case PET_SIZE.SMALL:
      return "Pequeño";
    case PET_SIZE.MEDIUM:
      return "Mediano";
    case PET_SIZE.LARGE:
      return "Grande";
    case PET_SIZE.EXTRA_LARGE:
      return "Extra Grande";

    default:
      return "Tamaño desconocido";
  }
};
