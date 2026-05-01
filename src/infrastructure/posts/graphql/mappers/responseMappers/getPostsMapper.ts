import { GetPostsResponse } from "@/domain/post/responses/postResponse";
import { PostsQuery } from "../../generated/graphql";
import { removeTypename } from "@/shared/lib/mapGraphqlData";
import { Post } from "@/domain/post";

export const getPostMapper = (data: PostsQuery): GetPostsResponse => {
  const { posts } = data;
  const { data: postData } = posts;

  const postDataMapped: Post[] = postData.map((p) => removeTypename(p));

  const newData: GetPostsResponse = {
    hasNextPage: posts.hasNextPage,
    cursor: posts.cursor,

    data: postDataMapped,
  };

  return newData;
};
