import { PostRepository } from "@/domain/post/repositories/PostRepository";
import { DeletePostResponse } from "@/domain/post/responses/postResponse";

export class DeletePostUseCase {
    constructor(private postRepository: PostRepository) {}

    async execute(postId: string): Promise<DeletePostResponse> {
        if(!postId) throw new Error('postId requerido')

        const deltedPostId  = await this.postRepository.deletePost(postId);

        return deltedPostId
    }
}