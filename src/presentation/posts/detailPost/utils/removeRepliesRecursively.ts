import { CommentItem } from "../interface/CommentItem";

export const removeNestedReplies = (
  comments: CommentItem[],
  rootCommentId: string,
) => {
  const idsToRemove = new Set<string>();
  const queue = [rootCommentId];

  while (queue.length > 0) {
    const currentParentId = queue.shift()!;

    comments.forEach((comment) => {
      if (comment.parentId === currentParentId) {
        idsToRemove.add(comment.id);
        queue.push(comment.id);
      }
    });
  }

  return comments.filter((comment) => !idsToRemove.has(comment.id));
};