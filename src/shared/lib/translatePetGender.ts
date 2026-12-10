import { PET_SEX } from "@/domain/shared/value-objects/pet";

export const translatePetGender = (gender: PET_SEX) => {
return gender === PET_SEX.MALE? 'Macho' : 'Hembra';
}