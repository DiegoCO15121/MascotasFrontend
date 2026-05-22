import { GetCommentsResponse } from "@/domain/comment/responses/getCommentsResponse";
import { CommentsQuery } from "@/infrastructure/graphql/generated/graphql";

export const getCommentResponseMapper = (
  response: CommentsQuery
): GetCommentsResponse => {
  const { hasNextPage, cursor, data } = response.comments;

  return {
    cursor,
    hasNextPage,
    
    data: data.map(comment => ({
      id: comment.id,
      userId: comment.userId,
      content: comment.content,
      profileImageUrl: comment.profileImageUrl ?? "",
      userName: comment.userName,
      childrenCount: comment.childrenCount,
      createdAt: new Date(comment.createdAt),
    })),
  };
};