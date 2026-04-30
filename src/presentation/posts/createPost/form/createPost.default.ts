import { POST_TYPE } from "@/domain/post/entities/Post"
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet"

export const createPostDefaultValues = {
      postType: POST_TYPE.ADOPTION,
      petName: '',
      yearOfBirth: '',
      sex: PET_SEX.MALE,
    
      /* breedId: 0, */
      size: PET_SIZE.MEDIUM,
      color: '',
      isSterilized: '',
      isVaccinated: '',
    
      description: '',
      imageUrl: [],
    
      location: {
        latitude: 0,
        longitude: 0,
      },
}