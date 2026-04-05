import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import * as schema from "../db/schema.js";
import { db } from "../db/db.js";

export const auth = betterAuth({
  trustedOrigins: ["*"],
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
});

export type Auth = typeof auth;
