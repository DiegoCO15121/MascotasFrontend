import { PET_SIZE } from "@/domain/shared/value-objects/pet";
import { UpdatePostFormValuesType } from "../form/updatePost.type";
import { dateMapper } from "../data/dateMapper";
import { timeMapper } from "../data/timeMapper";

export const postToForm = (petPost: any): UpdatePostFormValuesType => ({
  postType: petPost.postType,

  specie: petPost.pet.breed.specie,
  petName: petPost.pet.petName,
  yearOfBirth: petPost.pet.yearOfBirth?.toString() ?? "",
  sex: petPost.pet.sex,

  breedId: petPost.pet.breed.id,
  breedName: petPost.pet.breed.name,
  size: petPost.pet.size as PET_SIZE,
  color: petPost.pet.color ?? "",

  isSterilized: petPost.pet.isSterilized ? "t" : "",
  isVaccinated: petPost.pet.isVaccinated ? "t" : "",

  description: petPost.pet.description ?? "",
  imagesUrl: petPost.images,

  location: petPost.location,

  lastSeenDate: petPost.lostPost?.lastSeenDate
    ? dateMapper(petPost.lostPost.lastSeenDate)
    : new Date(),

  lastSeenTime: petPost.lostPost?.lastSeenTime
    ? timeMapper(petPost.lostPost.lastSeenTime)
    : new Date(),
  reward: petPost.lostPost?.reward ?? null,
  additionalInfo: petPost.lostPost?.additionalInfo ?? "",
});
