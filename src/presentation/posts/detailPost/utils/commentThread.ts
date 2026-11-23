import { CommentItem } from "../interface/CommentItem";
import { mappedReplies } from "./mappedReplies";
import { removeNestedReplies } from "./removeRepliesRecursively";

export const reconcileRootComments = (
  current: CommentItem[],
  roots: CommentItem[],
): CommentItem[] => {
  const rootsById = new Map(roots.map((root) => [root.id, root]));

  const reconciled = current.map((comment) => {
    if (comment.depth !== 0) return comment;

    const freshRoot = rootsById.get(comment.id);
    if (!freshRoot) return comment;

    rootsById.delete(comment.id);
    return { ...freshRoot, expanded: comment.expanded };
  });

  return [...reconciled, ...rootsById.values()];
};

export const replaceCommentReplies = (
  comments: CommentItem[],
  parentId: string,
  replies: Parameters<typeof mappedReplies>[0]["replies"],
): CommentItem[] => {
  const parent = comments.find((comment) => comment.id === parentId);
  if (!parent) return comments;

  const withoutReplies = removeNestedReplies(comments, parentId);
  const parentIndex = withoutReplies.findIndex(
    (comment) => comment.id === parentId,
  );
  const newReplies = mappedReplies({
    replies,
    comment: { ...parent, expanded: true },
  });

  return [
    ...withoutReplies.slice(0, parentIndex),
    { ...parent, expanded: true },
    ...newReplies,
    ...withoutReplies.slice(parentIndex + 1),
  ];
};
