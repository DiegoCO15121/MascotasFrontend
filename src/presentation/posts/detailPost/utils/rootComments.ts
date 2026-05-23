import { GetCommentsResponse } from "@/domain/comment/responses/getCommentsResponse";
import { CommentItem } from "../interface/CommentItem";

export const rootComments = ({
  response,
}: {
  response?: GetCommentsResponse | null;
}): CommentItem [] => {
  if (!response?.data) return [] as CommentItem[] ;

  return response.data.map((comment) => ({
    ...comment,

    parentId: null,

    depth: 0,

    expanded: false,
  }));
};
