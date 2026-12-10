import z from "zod";
import { LoginResponseSchema } from "./auth.schema";

export type LoginResponseType = z.infer<typeof LoginResponseSchema>