import { mapPost } from "./mapPost";
import { PostsQuery } from "@/infrastructure/graphql/generated/graphql";
import { PostWithUser } from "@/domain/post/responses/postResponse";

interface PaginatedPosts {
  hasNextPage: boolean;
  cursor?: string | null;
  data: PostWithUser[];
}

export const getPostMapper = (response: PostsQuery): PaginatedPosts => {
  const { posts } = response;
  return {
    hasNextPage: posts.hasNextPage,
    cursor: posts.cursor,
    data: posts.data.map((r) => mapPost(r)),
  };
};
