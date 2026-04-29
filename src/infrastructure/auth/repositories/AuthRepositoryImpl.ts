import { isAxiosError } from "axios";
import {
  AuthRepository,
  RegisterData,
 
} from "@/domain/auth";
import { restClient } from "../api/restClient";
import {
  LoginResponseSchema,
  RefreshTokenResultSchema,
  RegisterResponseSchema,
  ResendVerifyEmailSchema,
  VerifyEmailSchema,
} from "../validation/auth.schema";
import { mapLoginResponse } from "@/application/auth/login/mapper";
import { ResendVerifyEmailResult, VerifyEmailResult } from "@/domain/auth/responses/AuthResponse";

export class AuthRepositoryImpl implements AuthRepository {
  private url: string = "/auth";

  async login(email: string, password: string) {
    try {
      const { data } = await restClient.post(`${this.url}/sign-in`, {
        email,
        password,
      });

      const response = LoginResponseSchema.safeParse(data);

      if (!response.success) {
        throw new Error("Respuesta inválida del servidor");
      }

      const responseMapped = mapLoginResponse(data)

      return responseMapped;
    } catch (error) {
      if (isAxiosError(error)) {
        throw new Error(error.response?.data.message ?? "Error en el servidor");
      }

      throw new Error("No se pudo conectar al servidor");
    }
  }

  async register(data: RegisterData) {
    try {
      const { data: registerResponseData } = await restClient.post<string>(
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
      const { data } = await restClient.post(
        `${this.url}/refresh`,
        {},
        {
          headers: {
            Authorization: `Bearer ${"asdf"}`,
          },
        },
      );

      const response = RefreshTokenResultSchema.safeParse(data);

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

  async logOut(token: string) {
    try {
      const { data } = await restClient.post<string>(`${this.url}/sign-out`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return data;
    } catch (error) {
      if (isAxiosError(error)) {
        throw new Error(error.response?.data.message ?? "Error en el servidor");
      }

      throw new Error("No se pudo conectar al servidor");
    }
  }

  async verifyEmail(email: string, token: string): Promise<VerifyEmailResult> {
    try {
      const { data } = await restClient.post(`${this.url}/confirm-email`, {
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
      const { data } = await restClient.post(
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
