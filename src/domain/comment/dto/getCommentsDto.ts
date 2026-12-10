export type GetCommentsDto = {
  petPostId: string;
  parentId?: string | null;
  limit?: number;
  cursor?: string;
};
