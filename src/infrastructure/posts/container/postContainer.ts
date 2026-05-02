import { PostRepositoryImpl } from "../graphql/repositories/PostRepositoryImp";
import { useApolloClient } from "@apollo/client/react";
import { GetPostUseCase } from "@/application/posts/GetPostUseCase";
import { GetPostByIdUseCase } from "@/application/posts/GetPostByIdUseCase";
import { postImageRepositoryImp } from "../rest/repository/PostImageRepositoryImp";
import { restClient } from "@/infrastructure/auth";
import { CreatePostUseCase } from "@/application/posts/CreatePostUseCase";
import { UpdatePostUseCase } from "@/application/posts/UpdatePostUseCase";

export const createPostContainer = () => {
  const client = useApolloClient();

  const postRepository = new PostRepositoryImpl(client);
  const postImageRepository = new postImageRepositoryImp(restClient);

  return {
    createPostUseCase: new CreatePostUseCase(
      postRepository,
      postImageRepository,
    ),
    updatePostUseCase: new UpdatePostUseCase(postRepository),
    getPostsUseCase: new GetPostUseCase(postRepository),
    getPostByIde: new GetPostByIdUseCase(postRepository),
  };
};
