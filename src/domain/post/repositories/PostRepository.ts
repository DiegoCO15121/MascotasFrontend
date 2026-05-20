import { CreatePostData } from "../dto/createPostData";
import { GetPostsArgs } from "../dto/getPostArgs";
import { UpdatePostData } from "../dto/updatePostData";
import { Post } from "../entities/Post";
import {
  GetPostByIdResponse,
  GetPostsResponse,
} from "../responses/postResponse";

export interface PostRepository {
  createPost(data: CreatePostData): Promise<Post>;

  updatePost({
    postId,
    data,
  }: {
    postId: string;
    data: UpdatePostData;
  }): Promise<Post>;

  getPosts(postsArgs: GetPostsArgs): Promise<GetPostsResponse>;

  getPostById(id: string): Promise<GetPostByIdResponse>;

  deletePost(id: string): Promise<void>;
}
