import { CreateCommentDto } from "@/domain/comment/dto/createCommentDto";
import { GetCommentsDto } from "@/domain/comment/dto/getCommentsDto";
import { UpdateCommentDto } from "@/domain/comment/dto/updateCommentDto";
import { CommentRepository } from "@/domain/comment/repository/CommentRepository";
import { CreateCommentResponse } from "@/domain/comment/responses/CreateComment";
import { GetCommentsResponse } from "@/domain/comment/responses/getCommentsResponse";
import {
  CommentsDocument,
  CommentsQuery,
  CommentsQueryVariables,
  CreateCommentDocument,
  CreateCommentMutation,
  CreateCommentMutationVariables,
  RemoveCommentDocument,
  RemoveCommentMutation,
  RemoveCommentMutationVariables,
  UpdateCommentDocument,
  UpdateCommentMutation,
  UpdateCommentMutationVariables,
} from "@/infrastructure/graphql/generated/graphql";
import { ApolloClient } from "@apollo/client";
import { getCommentResponseMapper } from "../mappers/getCommentsResponseMapper";

export class CommentRepositoryImpl implements CommentRepository {
  constructor(private appolloClient: ApolloClient) {}

  async getComments({
    petPostId,
    parentId,
    limit,
    cursor,
  }: GetCommentsDto): Promise<GetCommentsResponse> {
    try {
      const response = await this.appolloClient.query<
        CommentsQuery,
        CommentsQueryVariables
      >({
        query: CommentsDocument,
        variables: { petPostId, parentId, limit, cursor },
        fetchPolicy: "no-cache",
      });

      if (!response.data) throw new Error("Error de respuesta");

      const responseMapped = getCommentResponseMapper(response.data);

      return responseMapped;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async createComment({
    content,
    petPostId,
    parentId,
  }: CreateCommentDto): Promise<CreateCommentResponse> {
    try {
      const response = await this.appolloClient.mutate<
        CreateCommentMutation,
        CreateCommentMutationVariables
      >({
        mutation: CreateCommentDocument,
        variables: { createCommentInput: { content, parentId, petPostId } },
      });

      return {
        success: response.data?.createComment.success,
        message: response.data?.createComment.message,
      };
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async updateComment({ content, commentId }: UpdateCommentDto): Promise<void> {
    try {
      await this.appolloClient.mutate<
        UpdateCommentMutation,
        UpdateCommentMutationVariables
      >({
        mutation: UpdateCommentDocument,
        variables: { updateCommentInput: { content }, commentId },
      });
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async deleteComment(commentId: string): Promise<void> {
    try {
      await this.appolloClient.mutate<
        RemoveCommentMutation,
        RemoveCommentMutationVariables
      >({
        mutation: RemoveCommentDocument,
        variables: { removeCommentId: commentId },
      });
    } catch (error: any) {
      throw new Error(error);
    }
  }
}
