import { POST_TYPE } from "@/domain/post/enums";
import { PostType } from "@/infrastructure/graphql/generated/graphql";

export const mapPostType = (type: POST_TYPE): PostType => {
  switch (type) {
    case POST_TYPE.LOST:
      return PostType.Lost;

    case POST_TYPE.ADOPTION:
      return PostType.Adoption;

    default:
      throw new Error("Invalid post type");
  }
};