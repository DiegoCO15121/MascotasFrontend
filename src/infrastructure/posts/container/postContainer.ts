import { PostRepositoryImpl } from "../graphql/repositories/PostRepositoryImp";
import { GetPostUseCase } from "@/application/posts/GetPostUseCase";
import { PostImageRepositoryImpl } from "../rest/repository/PostImageRepositoryImp";
import { CreatePostUseCase } from "@/application/posts/CreatePostUseCase";
import { GetPostByIdUseCase } from "@/application/posts/GetPostByIdUseCase";
import { UpdatePostUseCase } from "@/application/posts/UpdatePostUseCase";
import { DeletePostUseCase } from "@/application/posts/DeletePostUseCase";
import { ApolloClient } from "@apollo/client";
import { AxiosInstance } from "axios";

export const createPostsContainer = ({
  apolloClient,
  httpClient,
}: {
  apolloClient: ApolloClient;
  httpClient: AxiosInstance;
}) => {
  const postRepository = new PostRepositoryImpl(apolloClient);
  const postImageRepository = new PostImageRepositoryImpl(httpClient);

  return {
    getPostsUseCase: new GetPostUseCase(postRepository),
    GetPostByIdUseCase: new GetPostByIdUseCase(postRepository),
    createPostUseCase: new CreatePostUseCase(
      postRepository,
      postImageRepository
    ),
    updatePostUseCase: new UpdatePostUseCase(postRepository),
    deletePostUseCase: new DeletePostUseCase(postRepository)
  };
};
