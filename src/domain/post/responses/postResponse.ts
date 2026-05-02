import { Post } from "../entities/Post";

export type UploadImagesResponse = { url: string }[];

export type GetPostsResponse = {
  data: Post[];
  hasNextPage: boolean;
  cursor?: string | null;
};

export type GetPostByIdResponse = {
  petPost: Post;
  canRequestAdoption: {
    canRequest: boolean;
    reason: string;
  };
};

export type DeletePostResponse = {
  id: string
}