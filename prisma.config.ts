import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // process.env instead of env(): generate (postinstall) must work without a DB URL
    url: process.env.DATABASE_URL,
  },
});
