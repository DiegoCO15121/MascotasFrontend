import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";
import { RegisterData } from "@/domain/auth/dto";
import { restClient } from "../api/restClient";
import {
  LoginResponseSchema,
  RefreshTokenResultSchema,
  RegisterResponseSchema,
  ResendVerifyEmailSchema,
  VerifyEmailSchema,
} from "../validation/auth.schema";
import { isAxiosError } from "axios";
import {
  ResendVerifyEmailResult,
  VerifyEmailResult,
} from "@/domain/auth/entities";
import { catchError } from "@/shared/lib/catchError";

export class AuthRepositoryImpl implements AuthRepository {
  async login(email: string, password: string) {
    try {
      console.log(email, password);
      const { data } = await restClient.post("/sign-in", { email, password });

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
      const { data: registerResponseData } = await restClient.post<string>(
        "/sign-up",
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
      const { data } = await restClient.post("/refresh", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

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
      const { data } = await restClient.post<string>("/sign-out", {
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
      const { data } = await restClient.post("/confirm-email", { email, token });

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
      const { data } = await restClient.post("/resend-email-verication", { email });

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
