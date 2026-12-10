import { GetCommentsDto } from "@/domain/comment/dto/getCommentsDto";
import { CommentRepository } from "@/domain/comment/repository/CommentRepository";
import { GetCommentsResponse } from "@/domain/comment/responses/getCommentsResponse";

export class GetCommentsUseCase {
  constructor(private commentRepository: CommentRepository) {}

  async execute({
    petPostId,
    parentId,
    limit,
    cursor,
  }: GetCommentsDto): Promise<GetCommentsResponse> {
    if (!petPostId) throw new Error("id de post inválido");

    const comments = this.commentRepository.getComments({ petPostId, parentId, limit, cursor });

    return comments
  }
}
