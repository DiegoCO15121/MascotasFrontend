export type GetCommentsDto = {
  petPostId: string;
  parentId: string;
  limit?: number;
  cursor?: string;
};
