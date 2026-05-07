import { Post } from "@/domain/post";
import { PostWithUser } from "@/domain/post/responses/postResponse";

export const mapPost = (postData: any): PostWithUser => {
  const person = postData.user?.person
    ? {
        firstName: postData.user.person.firstName,
        lastName: postData.user.person.lastName,
      }
    : null;

  const shelter = postData.user?.shelter
    ? {
        name: postData.user.shelter.name,
        description: postData.user.shelter.description,
      }
    : null;

  let newData: PostWithUser = {
    id: postData.id,

    postType: postData.postType,

    user: {
      id: postData.user.id,
      profileImage: postData.user.profileImage,
      person,
      shelter,
    },

    location: {
      latitude: postData.location.latitude,
      longitude: postData.location.longitude,
    },

    pet: {
      petName: postData.petName,
      yearOfBirth: postData.yearOfBirth,
      sex: postData.sex,
      breed: {
        name: postData.breed.name,
        specie: postData.breed.specie,
        id: postData.breed.id
      },
      size: postData.size,
      color: postData.color,
      description: postData.description,
      isSterilized: postData.isSterilized,
      isVaccinated: postData.isVaccinated,
    },

    images: postData.images.map((img: any) => img.url),

    commentCount: postData.commentCount,
  };

  if (postData.lostPost) {
    newData = {
      ...newData,
      lostPost: {
        lastSeenDate: postData.lostPost.lastSeenDate,
        lastSeenTime: postData.lostPost.lastSeenTime,
        additionalInfo: postData.lostPost.additionalInfo,
        reward: postData.lostPost.reward,
      },
    };
  }
  return newData;
};
