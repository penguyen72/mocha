import { describe, expect, it } from "vitest";

import { resolveLanguage } from "./language";

describe("resolveLanguage", () => {
  it("uses a saved choice over the phone's languages", () => {
    expect(resolveLanguage("en", "vi-VN,vi;q=0.9")).toBe("en");
    expect(resolveLanguage("vi", "en-US,en;q=0.9")).toBe("vi");
  });

  it("ignores a saved value that is not a supported language", () => {
    expect(resolveLanguage("fr", "en-US")).toBe("en");
  });

  it("follows the first supported phone language", () => {
    expect(resolveLanguage(undefined, "en-US,en;q=0.9,vi;q=0.8")).toBe("en");
    expect(resolveLanguage(undefined, "vi-VN,vi;q=0.9,en;q=0.8")).toBe("vi");
    expect(resolveLanguage(undefined, "fr-FR,vi;q=0.7,en;q=0.5")).toBe("vi");
  });

  it("respects q-values rather than only list order", () => {
    expect(resolveLanguage(undefined, "en;q=0.4,vi;q=0.9")).toBe("vi");
  });

  it("falls back to Vietnamese", () => {
    expect(resolveLanguage(undefined, undefined)).toBe("vi");
    expect(resolveLanguage(null, "")).toBe("vi");
    expect(resolveLanguage(undefined, "fr-FR,de;q=0.8")).toBe("vi");
    expect(resolveLanguage(undefined, "en;q=0")).toBe("vi");
  });
});
