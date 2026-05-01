import { GetPostByIdResponse } from "@/domain/post/responses/postResponse";
import { PetPostDetailsQuery } from "../../generated/graphql";
import { removeTypename } from "@/shared/lib/mapGraphqlData";

export const getPostByIdMapper = (
  data: PetPostDetailsQuery,
): GetPostByIdResponse => {
  return removeTypename(data);
};
