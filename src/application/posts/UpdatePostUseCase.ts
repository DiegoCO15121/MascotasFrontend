import { Post } from "@/domain/post";
import { UpdatePostData } from "@/domain/post/dto/updatePostData";
import { PostRepository } from "@/domain/post/repositories/PostRepository";

export class UpdatePostUseCase {
  constructor(private postRepository: PostRepository) {}

  async execute({data, postId}:{data: UpdatePostData, postId: string}): Promise<Post> {
    if (!postId) {
      throw new Error("PostId no válido");
    }

    const post = await this.postRepository.updatePost({ postId, data });

    return post;
  }
}
