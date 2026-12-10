import { ApolloClient } from "@apollo/client";
import { CommentRepositoryImpl } from "../graphql/repository/CommentRepositoryImpl";
import { GetCommentsUseCase } from "@/application/comment/GetCommentsUseCase";
import { CreateCommentUseCase } from "@/application/comment/CreateCommentUseCase";
import { UpdateCommentUseCase } from "@/application/comment/UpdateCommentUseCase";
import { RemoveCommentUseCase } from "@/application/comment/RemoveCommentUseCase";

export const createCommentContainer = ({
  apolloClient,
}: {
  apolloClient: ApolloClient;
}) => {
  const commentRepository = new CommentRepositoryImpl(apolloClient);

  return {
    getCommentsUseCase: new GetCommentsUseCase(commentRepository),
    createCommentUseCase: new CreateCommentUseCase(commentRepository),
    updateCommentUseCase: new UpdateCommentUseCase(commentRepository),
    removeCommentUseCase: new RemoveCommentUseCase(commentRepository),
  };
};
