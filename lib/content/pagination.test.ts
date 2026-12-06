import { describe, expect, it } from "vitest";
import { clampPage, pageCount, paginationRange } from "./pagination";

describe("paper pagination", () => {
  it("computes at least one page and rounds up", () => {
    expect(pageCount(0)).toBe(1);
    expect(pageCount(24)).toBe(1);
    expect(pageCount(25)).toBe(2);
    expect(pageCount(754)).toBe(32);
  });

  it("clamps invalid or out-of-range pages", () => {
    expect(clampPage(undefined, 32)).toBe(1);
    expect(clampPage("", 32)).toBe(1);
    expect(clampPage("abc", 32)).toBe(1);
    expect(clampPage("0", 32)).toBe(1);
    expect(clampPage("5", 32)).toBe(5);
    expect(clampPage("999", 32)).toBe(32);
  });

  it("shows every page when there are seven or fewer", () => {
    expect(paginationRange(1, 1)).toEqual([1]);
    expect(paginationRange(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("adds gaps around the current page", () => {
    expect(paginationRange(1, 32)).toEqual([1, 2, 3, 4, "gap", 32]);
    expect(paginationRange(2, 32)).toEqual([1, 2, 3, 4, "gap", 32]);
    expect(paginationRange(16, 32)).toEqual([1, "gap", 15, 16, 17, "gap", 32]);
    expect(paginationRange(31, 32)).toEqual([1, "gap", 29, 30, 31, 32]);
    expect(paginationRange(32, 32)).toEqual([1, "gap", 29, 30, 31, 32]);
  });
});
