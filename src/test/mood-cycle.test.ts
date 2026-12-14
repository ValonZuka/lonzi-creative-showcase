import { describe, expect, it } from "vitest";
import { nextMood } from "@/components/aq/mood-provider";

describe("tapping the lynx or eagle", () => {
  it("cycles education → blockchain → cloud → achievements → default → education", () => {
    const seen = ["cool"] as Parameters<typeof nextMood>[0][];
    for (let i = 0; i < 5; i++) seen.push(nextMood(seen[seen.length - 1]!));
    expect(seen).toEqual(["cool", "edu", "blockchain", "cloud", "achievement", "cool"]);
  });
});
