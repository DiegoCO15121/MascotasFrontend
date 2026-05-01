import { Post } from "@/domain/post";
import { CreatePostMutation, UpdatePostMutation } from "../../generated/graphql";
import { removeTypename } from "@/shared/lib/mapGraphqlData";

export const PostMapper = (
  data: CreatePostMutation | UpdatePostMutation
): Post => {
  if ("createPost" in data) {
    return removeTypename(data.createPost);
  }

  if ("updatePost" in data) {
    return removeTypename(data.updatePost);
  }

  throw new Error("Invalid mutation response");
};