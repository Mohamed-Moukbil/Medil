import type { D1Database, R2Bucket } from "@cloudflare/workers-types";

declare global {
  interface CloudflareEnv {
    DB: D1Database;
    FILES: R2Bucket;

    BETTER_AUTH_SECRET?: string;
    BETTER_AUTH_URL?: string;

    GOOGLE_CLIENT_ID?: string;
    GOOGLE_CLIENT_SECRET?: string;
    GITHUB_CLIENT_ID?: string;
    GITHUB_CLIENT_SECRET?: string;

    RESEND_API_KEY?: string;
    RESEND_FROM_EMAIL?: string;

    NEXT_PUBLIC_SITE_URL?: string;
    NEXT_PUBLIC_FILES_URL?: string;
    FILES_PUBLIC_URL?: string;
  }
}

export {};
