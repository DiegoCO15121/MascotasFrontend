import {
  PET_STAY_LOCATION,
  REQUEST_HOUSING_TYPE,
  REQUEST_STATUS,
} from "@/domain/adoption/enums";
import { AdoptionRequestDetailResponseType } from "@/domain/adoption/responses/adoptionRequestDetailResponse";
import { PET_SEX, PET_SIZE } from "@/domain/shared/value-objects/pet";
import { AdoptionRequestQuery } from "@/infrastructure/graphql/generated/graphql";

export const getAdoptionRequestDetailMapper = (
  response: AdoptionRequestQuery,
): AdoptionRequestDetailResponseType => {
  const { adoptionRequest } = response;

  if (!adoptionRequest) {
    throw new Error("Adoption request not found");
  }

  const {
    id,
    status,
    housingType,
    isOwned,
    allowsPets,
    hasChildren,
    hasAllergies,
    allergyDetails,
    hasOtherPets,
    otherPetsDetails,
    petStayLocation,
    hoursAlone,
    acceptsFollowUpVisits,
    createdAt,
    requesterUser,
    petPost,
    travelPlan
  } = adoptionRequest;

  const {__typename, ...requesterData} = requesterUser

  return {
    id,

    status: status as unknown as REQUEST_STATUS,
    housingType: housingType as unknown as REQUEST_HOUSING_TYPE,

    isOwned,
    allowsPets,
    hasChildren,
    hasAllergies,
    allergyDetails,
    travelPlan,
    hasOtherPets,
    otherPetsDetails,

    petStayLocation: petStayLocation as unknown as PET_STAY_LOCATION,
    hoursAlone,
    acceptsFollowUpVisits,

    createdAt: new Date(Number(createdAt)),

    requesterUser: requesterData,

    petPost: {
      images: petPost.images?.map(img => img.url),

      user: {
        email: petPost.user.email,
        phone: petPost.user.phone,
        profileImageUrl: petPost.user.profileImageUrl,
        person: {
          firstName: petPost.user.person?.firstName,
          lastName: petPost.user.person?.lastName,
        },

        shelter: {
          name: petPost.user.shelter?.name,
          description: petPost.user.shelter?.description,
        },
      },

      location: {
        latitude: petPost.location.latitude,
        longitude: petPost.location.longitude,
      },

      petName: petPost.petName,
      yearOfBirth: petPost.yearOfBirth,
      sex: petPost.sex as unknown as PET_SEX,

      breed: {
        name: petPost.breed?.name,
        specie: petPost.breed?.specie,
      },

      size: petPost.size as unknown as PET_SIZE,
      description: petPost.description,
      color: petPost.color,
      isSterilized: petPost.isSterilized,
      isVaccinated: petPost.isVaccinated,
    },
  };
};
