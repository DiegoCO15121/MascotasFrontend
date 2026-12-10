import { PostRepository } from "@/domain/post/repositories/PostRepository";
import { DeletePostResponse } from "@/domain/post/responses/postResponse";

export class DeletePostUseCase {
  constructor(private postRepository: PostRepository) {}

  async execute(postId: string): Promise<void> {
    if (!postId) throw new Error("postId requerido");

    await this.postRepository.deletePost(postId);
  }
}
