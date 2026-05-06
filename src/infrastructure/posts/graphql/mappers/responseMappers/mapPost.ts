import { Post } from "@/domain/post";

export const mapPost = (postData: any): Post => {
  return {
    id: postData.id,
    userId: postData.user.id,

    postType: postData.postType,

    location: {
      latitude: postData.location.latitude,
      longitude: postData.location.longitude,
    },

    pet: {
      petName: postData.petName,
      yearOfBirth: postData.yearOfBirth,
      sex: postData.sex,
      breed: postData.breed?.name,
      size: postData.size,
      color: postData.color,
      description: postData.description,
      isSterilized: postData.isSterilized,
      isVaccinated: postData.isVaccinated,
    },

    images: postData.images.map((img: any) => img.url),

    commentCount: postData.commentCount,
  };
};
