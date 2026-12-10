import { GetCommentsResponse } from "@/domain/comment/responses/getCommentsResponse";
import { CommentItem } from "../interface/CommentItem";

export const mappedReplies = ({
  replies,
  comment
}: {
  replies?: GetCommentsResponse['data'] | null,
  comment: CommentItem
}) : CommentItem[] => {
    if (!replies) return [] as CommentItem[];

    return replies.map(reply => ({
        ...reply,

        parentId: comment.id,
        
        depth: comment.depth + 1,

        expanded: false
    }))
}