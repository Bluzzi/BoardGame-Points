import { z } from "zod";

const envSchema = z.object({
  POSTGRES_URL: z.url(),
});

export const envServer = envSchema.parse(process.env);
