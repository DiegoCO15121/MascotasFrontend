import { GetCommentsResponse } from "@/domain/comment/responses/getCommentsResponse";
import { CommentItem } from "../interface/CommentItem";

export const rootComments = ({
  response,
}: {
  response?: GetCommentsResponse['data'] | null;
}): CommentItem [] => {
  if (!response) return [] as CommentItem[] ;

  return response.map((comment) => ({
    ...comment,

    parentId: null,

    depth: 0,

    expanded: false,
  }));
};
