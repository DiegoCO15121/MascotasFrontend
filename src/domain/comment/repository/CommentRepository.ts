import { CreateCommentDto } from "../dto/createCommentDto";
import { GetCommentsDto } from "../dto/getCommentsDto";
import { UpdateCommentDto } from "../dto/updateCommentDto";
import { CreateCommentResponse } from "../responses/CreateComment";
import { GetCommentsResponse } from "../responses/getCommentsResponse";

export interface CommentRepository {
  createComment({
    content,
    petPostId,
    parentId,
  }: CreateCommentDto): Promise<CreateCommentResponse>;

  updateComment({ content, commentId }: UpdateCommentDto): Promise<void>;

  deleteComment(commentId: string): Promise<void>;

  getComments({
    petPostId,
    parentId,
    limit,
    cursor,
  }: GetCommentsDto): Promise<GetCommentsResponse>;
}
