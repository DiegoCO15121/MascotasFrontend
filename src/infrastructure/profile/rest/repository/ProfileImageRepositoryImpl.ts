import { ProfileImageRepository } from "@/domain/user/repositories/ProfileImageRepository";
import { AxiosInstance, isAxiosError } from "axios";

export class ProfileImageRepositoryImpl implements ProfileImageRepository {
  constructor(private restClient: AxiosInstance) {}

  private url: string = "/users/profile-picture";

  async uploadProfilePicture(image: string): Promise<{ url: string }> {
    try {
      const formData = new FormData();

      formData.append("file", {
        uri: image,
        type: "image/jpeg",
        name: image,
      } as any);

      const { data } = await this.restClient.patch(this.url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });


      return data;
    } catch (error) {
      if (isAxiosError(error)) {
        throw new Error(error.response?.data.message ?? "Error en el servidor");
      }

      throw new Error("No se pudo conectar al servidor");
    }
  }
}
