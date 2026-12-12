import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Runtime environment for the Worker.
 *
 * Secrets and vars live on the Cloudflare binding object. `process.env` is the
 * fallback for `next dev` / `next build` and for variables inlined by Next.js.
 */
export async function getRuntimeEnv(): Promise<CloudflareEnv> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return env;
  } catch {
    return {} as CloudflareEnv;
  }
}

export async function getEnvVar(name: string): Promise<string | undefined> {
  const env = await getRuntimeEnv();
  const value = (env as unknown as Record<string, unknown>)[name];
  if (typeof value === "string" && value.trim()) return value.trim();

  const fallback = process.env[name];
  return fallback?.trim() || undefined;
}
