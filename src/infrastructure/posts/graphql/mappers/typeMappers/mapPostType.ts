import { POST_TYPE } from "@/domain/post/enums";
import { PostType } from "@/infrastructure/graphql/generated/graphql";

export const mapPostType = (type: POST_TYPE | undefined): PostType | undefined => {
  switch (type) {
    case POST_TYPE.LOST:
      return PostType.Lost;

    case POST_TYPE.ADOPTION:
      return PostType.Adoption;

    default:
      return undefined
  }
};