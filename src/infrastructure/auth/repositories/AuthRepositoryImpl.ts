import { AuthRepository, RegisterData } from "@/domain/auth";
import {
  LoginResponseSchema,
  RefreshTokenResultSchema,
  RegisterResponseSchema,
  ResendVerifyEmailSchema,
  VerifyEmailSchema,
} from "../validation/auth.schema";
import {
  ResendVerifyEmailResult,
  VerifyEmailResult,
} from "@/domain/auth/responses/AuthResponse";
import { AxiosInstance, isAxiosError } from "axios";

export class AuthRepositoryImpl implements AuthRepository {
  constructor(private restClient: AxiosInstance) {}

  private url: string = "/auth";

  async login(email: string, password: string) {
    try {
      const { data } = await this.restClient.post(`${this.url}/sign-in`, {
        email,
        password,
      });

      const response = LoginResponseSchema.safeParse(data);

      if (!response.success) {
        throw new Error("Respuesta inválida del servidor");
      }

      return response.data;
    } catch (error) {
      if (isAxiosError(error)) {
        throw new Error(error.response?.data.message ?? "Error en el servidor");
      }

      throw new Error("No se pudo conectar al servidor");
    }
  }

  async register(data: RegisterData) {
    try {
      const { data: registerResponseData } = await this.restClient.post<string>(
        `${this.url}/sign-up`,
        data,
      );

      const response = RegisterResponseSchema.safeParse(registerResponseData);

      if (!response.success) {
        throw new Error("Error de respuesta");
      }

      return response.data;
    } catch (error) {
      if (isAxiosError(error)) {
        throw new Error(error.response?.data.message ?? "Error en el servidor");
      }

      throw new Error("No se pudo conectar al servidor");
    }
  }

  async refreshToken(token: string) {
    try {
      const { data } = await this.restClient.post(
        `${this.url}/refresh`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const response = RefreshTokenResultSchema.safeParse(data);

      if (!response.success) {
        throw new Error("Error de respuesta");
      }

      return response.data.tokens;
    } catch (error) {
      if (isAxiosError(error)) {
        throw new Error(error.response?.data.message ?? "Error en el servidor");
      }

      throw new Error("No se pudo conectar al servidor");
    }
  }

  async logOut(token: string) {
    console.log("Desde IMPL", token);

    try {
      const { data } = await this.restClient.post<string>(
        `${this.url}/sign-out`,
        {}, // body vacío
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log(data);

      return data;
    } catch (error) {
      console.log(error);

      if (isAxiosError(error)) {
        throw new Error(error.response?.data.message ?? "Error en el servidor");
      }

      throw new Error("No se pudo conectar al servidor");
    }
  }

  async verifyEmail(email: string, token: string): Promise<VerifyEmailResult> {
    try {
      const { data } = await this.restClient.post(`${this.url}/confirm-email`, {
        email,
        token,
      });

      const response = VerifyEmailSchema.safeParse(data);

      if (!response.success) {
        throw new Error("Error de respuesta");
      }

      return response.data;
    } catch (error) {
      if (isAxiosError(error)) {
        throw new Error(error.response?.data.message ?? "Error en el servidor");
      }

      throw new Error("No se pudo conectar al servidor");
    }
  }

  async resendVerifyEmail(email: string): Promise<ResendVerifyEmailResult> {
    try {
      const { data } = await this.restClient.post(
        `${this.url}/resend-email-verification`,
        { email },
      );

      const response = ResendVerifyEmailSchema.safeParse(data);

      if (!response.success) {
        throw new Error("Error de respuesta");
      }

      return response.data;
    } catch (error) {
      if (isAxiosError(error)) {
        throw new Error(error.response?.data.message ?? "Error en el servidor");
      }

      throw new Error("No se pudo conectar al servidor");
    }
  }
}
