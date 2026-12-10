import z from "zod";

export const PostImageResponseSchema = z.array(
  z.object({
    url: z.string(),
  }),
);
