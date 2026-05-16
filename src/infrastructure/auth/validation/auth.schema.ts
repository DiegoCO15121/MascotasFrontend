import { z } from "zod";

export const LoginResponseSchema = z.object({
  tokens: z.object({
    accessToken: z.string(),
    refreshToken: z.string(),
  }),

  user: z.object({
    userType: z.string(),
    id: z.string(),
  }),
});

export const RegisterResponseSchema = z.object({
  message: z.string(),
});

export const RefreshTokenResultSchema = z.object({
  tokens: z.object({
    accessToken: z.string(),
    refreshToken: z.string(),
  }),

  user: z.object({
    userType: z.string(),
    id: z.string(),
  }),
});

export const VerifyEmailSchema = z.object({
  message: z.string(),
});

export const ResendVerifyEmailSchema = z.object({
  message: z.string(),
});
