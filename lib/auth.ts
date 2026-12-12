import "server-only";

import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

import * as schema from "@/db/schema";
import { getDb } from "@/lib/db";
import { getEnvVar } from "@/lib/env";
import {
  sendChangeEmailConfirmation,
  sendPasswordResetEmail,
  sendVerificationEmail,
} from "@/lib/auth/emails";
import { getSiteUrl } from "@/lib/site-url";

let authPromise: ReturnType<typeof createAuth> | null = null;

/**
 * Better Auth instance backed by the D1 `DB` binding.
 *
 * Built lazily because the Worker bindings (D1 + secrets) are only available
 * at request time. The promise is shared between calls so the Drizzle adapter
 * is only initialized once per Worker isolate.
 */
export function getAuth(): ReturnType<typeof createAuth> {
  if (!authPromise) {
    authPromise = createAuth().catch((error) => {
      authPromise = null;
      throw error;
    });
  }
  return authPromise;
}

async function createAuth() {
  const db = await getDb();
  if (!db) {
    throw new Error("Better Auth requires the D1 binding `DB`.");
  }

  const [
    secret,
    configuredUrl,
    googleClientId,
    googleClientSecret,
    githubClientId,
    githubClientSecret,
  ] = await Promise.all([
    getEnvVar("BETTER_AUTH_SECRET"),
    getEnvVar("BETTER_AUTH_URL"),
    getEnvVar("GOOGLE_CLIENT_ID"),
    getEnvVar("GOOGLE_CLIENT_SECRET"),
    getEnvVar("GITHUB_CLIENT_ID"),
    getEnvVar("GITHUB_CLIENT_SECRET"),
  ]);

  if (!secret) {
    throw new Error("Better Auth requires the `BETTER_AUTH_SECRET` secret.");
  }

  const baseURL = (configuredUrl || getSiteUrl()).replace(/\/$/, "");
  const socialProviders = {
    ...(googleClientId && googleClientSecret
      ? { google: { clientId: googleClientId, clientSecret: googleClientSecret } }
      : {}),
    ...(githubClientId && githubClientSecret
      ? { github: { clientId: githubClientId, clientSecret: githubClientSecret } }
      : {}),
  };

  return betterAuth({
    appName: "MEDIL",
    baseURL,
    secret,
    database: drizzleAdapter(db, {
      provider: "sqlite",
      schema,
      transaction: false,
    }),
    trustedOrigins: [
      baseURL,
      ...(baseURL === "http://localhost:3000" ? [] : ["http://localhost:3000"]),
    ],
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
      requireEmailVerification: true,
      resetPasswordTokenExpiresIn: 60 * 60,
      sendResetPassword: async ({ user, url }) => {
        await sendPasswordResetEmail(user.email, url);
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      sendOnSignIn: true,
      autoSignInAfterVerification: true,
      expiresIn: 60 * 60,
      sendVerificationEmail: async ({ user, url }) => {
        await sendVerificationEmail(user.email, url);
      },
    },
    socialProviders,
    user: {
      additionalFields: {
        isAdmin: {
          type: "boolean",
          required: false,
          defaultValue: false,
          input: false,
        },
        grade: {
          type: "string",
          required: false,
        },
        avatarUrl: {
          type: "string",
          required: false,
        },
      },
      changeEmail: {
        enabled: true,
        sendChangeEmailConfirmation: async ({ user, newEmail, url }) => {
          await sendChangeEmailConfirmation(user.email, newEmail, url);
        },
      },
    },
    advanced: {
      ipAddress: {
        ipAddressHeaders: ["cf-connecting-ip"],
      },
    },
    plugins: [nextCookies()],
  });
}
