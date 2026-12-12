"use client";

import { createAuthClient } from "better-auth/react";

/**
 * Browser-side Better Auth client.
 *
 * Requests default to the current origin under `/api/auth`, so previews and
 * production both work without a build-time URL.
 */
export const authClient = createAuthClient({
  basePath: "/api/auth",
});

export type AuthSession = typeof authClient.$Infer.Session;
