import { BREED_SPECIE } from "@/domain/breed/enum";
import { POST_TYPE } from "@/domain/post/enums";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";

export const createPostDefaultValues = {
  postType: POST_TYPE.ADOPTION,
  specie: BREED_SPECIE.DOG,
  petName: "",
  yearOfBirth: "",
  sex: PET_SEX.MALE,

  breedId: "",
  breedName: "",
  size: PET_SIZE.MEDIUM,
  color: "",
  isSterilized: "",
  isVaccinated: "",

  description: "",
  imageUrl: [],

  location: {
    latitude: 0,
    longitude: 0,
  },
};
