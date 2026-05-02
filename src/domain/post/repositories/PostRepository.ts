import { CreatePostData } from "../dto/createPostData";
import { UpdatePostData } from "../dto/updatePostData";
import { Post } from "../entities/Post";
import {
  DeletePostResponse,
  GetPostByIdResponse,
  GetPostsResponse,
} from "../responses/postResponse";

export interface PostRepository {
  createPost(data: CreatePostData): Promise<Post>;

  updatePost(postId: string, data: UpdatePostData): Promise<Post>;

  getPosts(): Promise<GetPostsResponse>;

  getPostById(id: string): Promise<GetPostByIdResponse>;

  deletePost(id: string): Promise<DeletePostResponse>;
}
