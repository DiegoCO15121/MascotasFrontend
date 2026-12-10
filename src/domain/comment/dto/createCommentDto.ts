export type CreateCommentDto = {
  content: string;
  petPostId: string;
  parentId?: string | null;
};
