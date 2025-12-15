import { env } from "@/env.mjs";
import { betterAuth } from "better-auth";
import { Pool } from "pg";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET!,
  database: new Pool({
    connectionString: env.AUTH_DATABASE_URL
  }),

  emailAndPassword: {
    enabled: true
  },

  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    strategy: "jwt"
  }
});
