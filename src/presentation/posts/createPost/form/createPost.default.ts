import { PETS_SEX, PETS_SIZE } from "@/domain/pets/entities/Pets"
import { POST_TYPE } from "@/domain/post/entities/Post"

export const createPostDefaultValues = {
      postType: POST_TYPE.ADOPTION,
      petName: '',
      yearOfBirth: '',
      sex: PETS_SEX.MALE,
    
      /* breedId: 0, */
      size: PETS_SIZE.MEDIUM,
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