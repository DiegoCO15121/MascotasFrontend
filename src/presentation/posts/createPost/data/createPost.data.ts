import { PETS_SEX, PETS_SIZE } from "@/domain/pets/entities/Pets";
import { POST_TYPE } from "@/domain/post/entities/Post";

export const postTypes = [
  { label: "Adopción", value: POST_TYPE.ADOPTION },
  { label: "Pérdida", value: POST_TYPE.LOST },
];

export const petSex = [
  { label: "Macho", value: PETS_SEX.MALE },
  { label: "Hembra", value: PETS_SEX.FEMALE },
];

export const petSize = [
  { label: "Pequeño", value: PETS_SIZE.SMALL },
  { label: "Mediano", value: PETS_SIZE.MEDIUM },
  { label: "Grande", value: PETS_SIZE.LARGE },
  { label: "Extra Grande", value: PETS_SIZE.EXTRA_LARGE },
];

export const petSterilized = [
  { label: "Sí", value: 't' },
  { label: "No", value: '' },
];

export const petVaccinated = [
  { label: "Sí", value: 't' },
  { label: "No", value: '' },
]
