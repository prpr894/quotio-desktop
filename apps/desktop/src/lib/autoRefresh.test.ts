import { describe, expect, it } from "vitest";
import { parseAutoRefreshSec } from "./autoRefresh";

describe("parseAutoRefreshSec", () => {
  it("keeps a saved option, including off", () => {
    expect(parseAutoRefreshSec("0")).toBe(0);
    expect(parseAutoRefreshSec("60")).toBe(60);
  });

  it("falls back to 10 seconds when nothing valid is saved", () => {
    expect(parseAutoRefreshSec(null)).toBe(10);
    expect(parseAutoRefreshSec("")).toBe(10);
    expect(parseAutoRefreshSec("7")).toBe(10);
    expect(parseAutoRefreshSec("abc")).toBe(10);
  });
});
