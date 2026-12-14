// drizzle.config.ts
import { loadEnvFile } from "node:process"
import { defineConfig } from "drizzle-kit"

loadEnvFile(".env.local")

export default defineConfig({
  dialect: "postgresql",
  schema: "./db/schema.ts",
  dbCredentials: { url: process.env.DATABASE_URL! },
})