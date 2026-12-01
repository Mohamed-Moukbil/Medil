import { afterEach, describe, expect, it, vi } from "vitest";
import { getAuthRedirectOrigin } from "./config";

describe("getAuthRedirectOrigin", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("uses the live browser origin so the PKCE cookie matches the callback", () => {
    vi.stubGlobal("window", { location: { origin: "http://localhost:3001" } });
    expect(getAuthRedirectOrigin()).toBe("http://localhost:3001");
  });

  it("falls back to the configured site URL outside the browser", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://medil.io/");
    expect(getAuthRedirectOrigin()).toBe("https://medil.io");
  });
});
