import { BREED_SPECIE } from "@/domain/breed/enum";
import { POST_TYPE } from "@/domain/post/enums";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";
import { UpdatePostFormValuesType } from "./updatePost.type";

export const updatePostDefaultValues: UpdatePostFormValuesType = {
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
  imagesUrl: [],

  location: {
    latitude: 0,
    longitude: 0,
  },

 /*  lastSeenTime: new Date(),
  lastSeenDate: new Date(), */
  reward: null,
  additionalInfo: "",
};
