import { Post } from "@/domain/post/entities/Post";
import { mapPost } from "./mapPost";
import { PostsQuery } from "@/infrastructure/graphql/generated/graphql";

interface BackendResponse {
  hasNextPage: boolean;
  cursor: string;
  data: any[];
}

interface PaginatedPosts {
  hasNextPage: boolean;
  cursor?: string | null;
  data: Post[];
}

export const getPostMapper = (response: PostsQuery): PaginatedPosts => {
  const { posts } = response;
  return {
    hasNextPage: posts.hasNextPage,
    cursor: posts.cursor,
    data: posts.data.map((r) => mapPost(r)),
  };
};
