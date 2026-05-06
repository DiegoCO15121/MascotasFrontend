import { PostImageRepository } from "@/domain/post/repositories/PostImageRepository";
import { UploadImagesResponse } from "@/domain/post/responses/postResponse";
import { PostImageResponseSchema } from "../validation/post.schema";
import { AxiosInstance, isAxiosError } from "axios";
import { JSONSchema } from "zod/v4/core";

export class PostImageRepositoryImpl implements PostImageRepository {
  constructor(private restClient: AxiosInstance) {}

  private url: string = "/pet-posts";

  async uploadImages(
    postId: string,
    images: string[],
  ): Promise<UploadImagesResponse> {
    try {
      const formData = new FormData();

      // Agregar cada imagen al FormData
      images.forEach((image, index) => {
        formData.append("images", {
          uri: image,
          type: "image/jpeg",
          name: `image_${index}.jpg`,
        } as any);
      });

      const { data } = await this.restClient.post(
        `${this.url}/${postId}/images`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      const response = PostImageResponseSchema.safeParse(data);

      if (!response.success) throw new Error("Respuesta inválida del Servidor");

      return response.data;
    } catch (error) {
      if (isAxiosError(error)) {
        throw new Error(error.response?.data.message ?? "Error en el servidor");
      }

      throw new Error("No se pudo conectar al servidor");
    }
  }
}
