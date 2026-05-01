import { Post } from "@/domain/post";
import { PostRepository } from "@/domain/post/repositories/PostRepository";
import { GetPostsResponse } from "@/domain/post/responses/postResponse";

export class GetPostUseCase {
  constructor(private postRepository: PostRepository) {}

  async execute(): Promise<GetPostsResponse> {
    const posts = await this.postRepository.getPosts();

    return posts;
  }
}
