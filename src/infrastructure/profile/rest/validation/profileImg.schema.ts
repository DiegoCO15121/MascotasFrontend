import z from "zod";

export const ProfileImageResponseSchema = z.object({
  url: z.string(),
});
