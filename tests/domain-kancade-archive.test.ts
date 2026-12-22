import { describe, expect, it } from "vitest";
import { archivedGames } from "../src/kancade-archive";

describe("KanCade 游戏目录", () => {
  it("条目 ID 唯一且字段完整", () => {
    expect(archivedGames.length).toBeGreaterThan(20);
    expect(new Set(archivedGames.map((g) => g.id)).size).toBe(archivedGames.length);
    for (const g of archivedGames) {
      expect(g.name.length).toBeGreaterThan(0);
      expect(g.detail.length).toBeGreaterThan(0);
      expect(g.url.startsWith("https://") || g.url.startsWith("games/")).toBe(true);
    }
  });
  it("包含本地与远程两类地址", () => {
    expect(archivedGames.some((g) => g.url.startsWith("games/"))).toBe(true);
    expect(archivedGames.some((g) => g.url.startsWith("https://"))).toBe(true);
  });
});
