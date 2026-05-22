import { CommentRepository } from "@/domain/comment/repository/CommentRepository";

export class RemoveCommentUseCase {
  constructor(private commentRepository: CommentRepository) {}

  async execute(commentId: string): Promise<void> {
    if (!commentId) throw new Error("id de comentario no válido");

    await this.commentRepository.deleteComment(commentId);
  }
}
