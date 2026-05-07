import { GetPostByIdResponse } from "@/domain/post/responses/postResponse";
import { PetPostDetailsQuery } from "@/infrastructure/graphql/generated/graphql";
import { removeTypename } from "@/shared/lib/mapGraphqlData";
import { mapPost } from "./mapPost";

export const getPostByIdMapper = (
  data: PetPostDetailsQuery,
): GetPostByIdResponse => {
  const { petPostDetails } = data;

  return {
    canRequestAdoption: removeTypename(petPostDetails.canRequestAdoption),

    petPost: mapPost(petPostDetails.petPost),
  };
};
