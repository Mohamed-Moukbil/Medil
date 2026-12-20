import { describe, expect, it } from "vitest";
import { parseByteRange } from "./byte-range";

describe("parseByteRange", () => {
  it("renvoie null sans en-tête ou avec une unité non gérée", () => {
    expect(parseByteRange(null, 1000)).toBeNull();
    expect(parseByteRange("items=0-10", 1000)).toBeNull();
  });

  it("lit les plages ouvertes, bornées et suffixaires", () => {
    expect(parseByteRange("bytes=0-99", 1000)).toEqual({ start: 0, end: 99 });
    expect(parseByteRange("bytes=500-", 1000)).toEqual({ start: 500, end: 999 });
    expect(parseByteRange("bytes=-100", 1000)).toEqual({ start: 900, end: 999 });
    expect(parseByteRange("bytes=-5000", 1000)).toEqual({ start: 0, end: 999 });
    expect(parseByteRange("bytes=0-5000", 1000)).toEqual({ start: 0, end: 999 });
    expect(parseByteRange("  bytes=10-10 ", 1000)).toEqual({ start: 10, end: 10 });
    expect(parseByteRange("BYTES=0-0", 1)).toEqual({ start: 0, end: 0 });
  });

  it("rejette les plages invalides ou hors bornes", () => {
    expect(parseByteRange("bytes=1000-", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=1000-1200", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=50-10", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=-0", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=-", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=abc-def", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=0-10,20-30", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=0-10", 0)).toBe("invalid");
  });
});
