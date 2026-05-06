import { Post } from "@/domain/post";
import { GetPostsArgs } from "@/domain/post/dto/getPostArgs";
import { PostRepository } from "@/domain/post/repositories/PostRepository";
import { GetPostsResponse } from "@/domain/post/responses/postResponse";

export class GetPostUseCase {
  constructor(private postRepository: PostRepository) {}

  async execute(postsArgs: GetPostsArgs): Promise<GetPostsResponse> {
    const posts = await this.postRepository.getPosts(postsArgs);

    return posts;
  }
}
