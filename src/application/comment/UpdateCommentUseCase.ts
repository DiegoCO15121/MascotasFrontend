import { UpdateCommentDto } from "@/domain/comment/dto/updateCommentDto";
import { CommentRepository } from "@/domain/comment/repository/CommentRepository";

export class UpdateCommentUseCase {
  constructor(private commentRepository: CommentRepository) {}

  async execute({ commentId, content }: UpdateCommentDto): Promise<void> {
    if (!commentId) throw new Error("id de comentario no válido");

    await this.commentRepository.updateComment({ content, commentId });
  }
}
