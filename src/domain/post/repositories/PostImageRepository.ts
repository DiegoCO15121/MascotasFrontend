import { UploadImagesResponse } from "../responses/postResponse";

export interface PostImageRepository {
  uploadImages(postId: string, images: string[]): Promise<UploadImagesResponse>;
}