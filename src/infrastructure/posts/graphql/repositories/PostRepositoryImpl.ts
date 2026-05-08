import { Post } from "@/domain/post";
import { PostRepository } from "@/domain/post/repositories/PostRepository";
import {
  CreatePostDocument,
  CreatePostMutation,
  CreatePostMutationVariables,
  PetPostDetailsDocument,
  PetPostDetailsQuery,
  PetPostDetailsQueryVariables,
  PostsDocument,
  PostsQuery,
  PostsQueryVariables,
  PostType,
  RemovePostDocument,
  RemovePostMutation,
  RemovePostMutationVariables,
  UpdatePostDocument,
  UpdatePostMutation,
  UpdatePostMutationVariables,
} from "@/infrastructure/graphql/generated/graphql";
import {
  DeletePostResponse,
  GetPostByIdResponse,
  GetPostsResponse,
} from "@/domain/post/responses/postResponse";
import { CreatePostData } from "@/domain/post/dto/createPostData";
import {
  mapPetSexType,
  mapPostType,
  mapSizeType,
} from "../mappers/typeMappers";
import {
  getPostByIdMapper,
  getPostMapper,
  PostMapper,
} from "../mappers/responseMappers";
import { ApolloClient } from "@apollo/client";
import { UpdatePostData } from "@/domain/post/dto/updatePostData";
import { GetPostsArgs } from "@/domain/post/dto/getPostArgs";
import { POST_TYPE } from "@/domain/post/enums";

export class PostRepositoryImpl implements PostRepository {
  constructor(private client: ApolloClient) {}

  async getPosts({
    postType,
    limit,
    cursor,
  }: GetPostsArgs): Promise<GetPostsResponse> {
    const postTypeMapped: PostType | undefined = mapPostType(
      postType as POST_TYPE,
    );

    try {
      const response = await this.client.query<PostsQuery, PostsQueryVariables>(
        {
          query: PostsDocument,
          fetchPolicy: "no-cache",
          variables: {
            postType: postTypeMapped,
            limit,
            cursor,
          },
        },
      );

      if (!response.data) {
        throw new Error("Error de Respuesta");
      }

      const responseMapped = getPostMapper(response.data);

      return responseMapped;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  async getPostById(id: string): Promise<GetPostByIdResponse> {
    try {
      const response = await this.client.query<
        PetPostDetailsQuery,
        PetPostDetailsQueryVariables
      >({
        query: PetPostDetailsDocument,
        fetchPolicy: "no-cache",
        variables: {
          petPostDetailsId: id,
        },
      });

      if (!response.data) {
        throw new Error("Error de Respuesta");
      }

      const responseMapped = getPostByIdMapper(response.data);

      return responseMapped;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  async createPost(data: CreatePostData): Promise<Post> {
    const {
      postType,
      petName,
      yearOfBirth,
      sex,
      breedId,
      location,
      size,
      description,
      color,
      isSterilized,
      isVaccinated,
      lostPost,
    } = data;

    try {
      const response = await this.client.mutate<
        CreatePostMutation,
        CreatePostMutationVariables
      >({
        mutation: CreatePostDocument,
        variables: {
          createPostInput: {
            postType: mapPostType(postType)!,
            sex: mapPetSexType(sex),
            size: mapSizeType(size),
            location,
            petName,
            yearOfBirth,
            description,
            breedId,
            color,
            isSterilized,
            isVaccinated,
            lostPost,
          },
        },
      });

      if (!response.data) throw new Error("Error de respuesta");

      const responseMapped = PostMapper(response.data);

      return responseMapped;
    } catch (error: any) {
      console.log(JSON.stringify(error, null, 2));
      throw new Error(error);
    }
  }

  async updatePost(postId: string, data: UpdatePostData): Promise<Post> {
    const {
      petName,
      yearOfBirth,
      sex,
      breedId,
      location,
      size,
      description,
      color,
      isSterilized,
      isVaccinated,
    } = data;
    try {
      const response = await this.client.mutate<
        UpdatePostMutation,
        UpdatePostMutationVariables
      >({
        mutation: UpdatePostDocument,
        variables: {
          updatePostId: postId,
          updatePostInput: {
            petName,
            yearOfBirth,
            sex: mapPetSexType(sex),
            breedId,
            location,
            color,
            isSterilized,
            isVaccinated,
            size: mapSizeType(size),
            description,
          },
        },
      });

      if (!response.data) throw new Error("Error de respuesta");

      const responseMapped = PostMapper(response.data);

      return responseMapped;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async deletePost(id: string): Promise<DeletePostResponse> {
    try {
      const response = await this.client.mutate<
        RemovePostMutation,
        RemovePostMutationVariables
      >({
        mutation: RemovePostDocument,
        variables: {
          removePostId: id,
        },
      });

      if (!response.data) throw new Error("Error de respuesta");

      return response.data.removePost;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}
