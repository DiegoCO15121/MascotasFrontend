import { ProfileImageRepository } from "@/domain/user/repositories/ProfileImageRepository";
import { AxiosInstance, isAxiosError } from "axios";
import { ProfileImageResponseSchema } from "../validation/profileImg.schema";


export class ProfileImageRepositoryImpl implements ProfileImageRepository {
  constructor(private restClient: AxiosInstance) {}

  private url: string = "/users/profile-picture";

  async uploadProfilePicture(image: string): Promise<{ url: string }> {
    try {
      const formData = new FormData();

      formData.append("file", image);

      const { data } = await this.restClient.patch(this.url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const response = ProfileImageResponseSchema.safeParse(data);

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
