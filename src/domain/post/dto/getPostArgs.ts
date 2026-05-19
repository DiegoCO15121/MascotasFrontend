import { POST_TYPE } from "../enums";

export type GetPostsArgs = {
  postType?: POST_TYPE;
  cursor?: string;
  limit?: number;
  userId?: string | null
}