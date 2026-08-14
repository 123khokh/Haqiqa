import { describe, expect, it } from "vitest";
import { CATEGORIES, CATEGORY_META, getDailyFact, listFacts } from "./facts";

describe("facts catalog", () => {
  it("contains the required nine categories", () => {
    expect(CATEGORIES).toHaveLength(9);
    expect(CATEGORIES).toEqual(expect.arrayContaining(["ocean", "science", "animals", "space", "history", "geography", "technology", "health", "environment"]));
  });

  it("returns stable collection contracts for list and daily queries", async () => {
    const result = await listFacts({ category: "all", limit: 2 });
    expect(typeof result === "object" && "items" in result && "hasMore" in result).toBe(true);
    expect(Array.isArray((result as any).items)).toBe(true);
    const daily = await getDailyFact();
    expect(daily === null || typeof daily === "object").toBe(true);
  });

  it("provides bilingual labels and source queries for every category", () => {
    for (const category of CATEGORIES) {
      expect(CATEGORY_META[category].ar).toBeTruthy();
      expect(CATEGORY_META[category].en).toBeTruthy();
      expect(CATEGORY_META[category].queryAr).toBeTruthy();
      expect(CATEGORY_META[category].queryEn).toBeTruthy();
    }
  });
});
