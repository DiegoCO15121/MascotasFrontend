import { Post } from "../entities/Post";

export type UploadImagesResponse = { url: string }[];

export type PostWithUser = Post & {
  user: {
    id: string;
    profileImage: string | null;
    person: {
      firstName: string;
      lastName: string;
    } | null;
    shelter: {
      name: string;
      description: string;
    } | null;
  };
};

export type GetPostsResponse = {
  data: PostWithUser[];
  hasNextPage: boolean;
  cursor?: string | null;
};

export type GetPostByIdResponse = {
  petPost: PostWithUser;
  canRequestAdoption: {
    canRequest: boolean;
    reason: string;
  };
};

export type DeletePostResponse = {
  id: string;
};
