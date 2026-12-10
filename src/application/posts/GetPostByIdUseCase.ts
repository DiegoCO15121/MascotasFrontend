import { Post } from "@/domain/post";
import { PostRepository } from "@/domain/post/repositories/PostRepository";
import { GetPostByIdResponse } from "@/domain/post/responses/postResponse";

export class GetPostByIdUseCase {
  constructor(private postRepository: PostRepository) {}

  async execute(postId: string): Promise<GetPostByIdResponse> {
    if (!postId) {
      throw new Error("PostId inválido");
    }

    const post = await this.postRepository.getPostById(postId);

    return post;
  }
}
