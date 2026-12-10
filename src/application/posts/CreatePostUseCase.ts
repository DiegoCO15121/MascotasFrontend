import { Post } from "@/domain/post";
import { CreatePostData } from "@/domain/post/dto/createPostData";
import { PostImageRepository } from "@/domain/post/repositories/PostImageRepository";
import { PostRepository } from "@/domain/post/repositories/PostRepository";
import { postImagesMapper } from "./mappers/postImages.mapper";

export class CreatePostUseCase {
  constructor(
    private postRepository: PostRepository,
    private postImageRepository: PostImageRepository,
  ) {}

  async execute(data: CreatePostData, images: string[]): Promise<Post> {
    const post = await this.postRepository.createPost(data);

    const updatedImages = await this.postImageRepository.uploadImages(
      post.id,
      images,
    );

    const updatedImagesMapped = postImagesMapper(updatedImages);

    return {
      ...post,
      images: updatedImagesMapped,
    };
  }
}
