import { envServer } from "#/env/server";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  dbCredentials: {
    url: envServer.POSTGRES_URL,
  },
  out: "./drizzle",
  schema: "./src/database/schema.ts",
});
