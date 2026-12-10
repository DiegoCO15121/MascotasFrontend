import { CreateCommentDto } from "@/domain/comment/dto/createCommentDto";
import { CommentRepository } from "@/domain/comment/repository/CommentRepository";

export class CreateCommentUseCase {
  constructor(private commentRepository: CommentRepository) {}

  async execute({
    content,
    petPostId,
    parentId,
  }: CreateCommentDto): Promise<void> {
    const normalizedContent = content.trim();

    if (!normalizedContent) throw new Error("Contenido no válido");
    if (!petPostId) throw new Error("petPostId no válido");

    await this.commentRepository.createComment({
      content: normalizedContent,
      petPostId,
      parentId,
    });
  }
}
