import { POST_TYPE } from "../enums";

export type GetPostsArgs = {
  postType?: POST_TYPE | null;
  cursor?: string;
  limit?: number;
}