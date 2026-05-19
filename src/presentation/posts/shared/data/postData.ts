import { BREED_SPECIE } from "@/domain/breed/enum";
import { POST_TYPE } from "@/domain/post/enums";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";

export const postTypes = [
  { label: "Adopción", value: POST_TYPE.ADOPTION },
  { label: "Pérdida", value: POST_TYPE.LOST },
];

export const petSex = [
  { label: "Macho", value: PET_SEX.MALE },
  { label: "Hembra", value: PET_SEX.FEMALE },
];

export const petSize = [
  { label: "Pequeño", value: PET_SIZE.SMALL },
  { label: "Mediano", value: PET_SIZE.MEDIUM },
  { label: "Grande", value: PET_SIZE.LARGE },
  { label: "Extra Grande", value: PET_SIZE.EXTRA_LARGE },
];

export const petSterilized = [
  { label: "Sí", value: 't' },
  { label: "No", value: '' },
];

export const petVaccinated = [
  { label: "Sí", value: 't' },
  { label: "No", value: '' },
]

export const petSpecie = [
  {label: 'Perro' , value: BREED_SPECIE.DOG},
  {label: 'Gato' , value: BREED_SPECIE.CAT}
]