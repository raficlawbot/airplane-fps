import { describe, it, expect } from "vitest";
import {
  clamp,
  movePlayer,
  advanceBullet,
  isBulletAlive,
  applyHitToEnemies,
  didHitFriendly,
  shouldLevelComplete,
} from "../src/gameCore.js";

describe("gameCore", () => {
  it("clamp bounds", () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-1, 0, 10)).toBe(0);
    expect(clamp(11, 0, 10)).toBe(10);
  });

  it("movePlayer respects bounds", () => {
    const next = movePlayer({ x: 0, z: 0 }, { x: 1, z: -1 }, 2, {
      minX: -4,
      maxX: 4,
      minZ: -55,
      maxZ: 10,
    });
    expect(next.x).toBe(2);
    expect(next.z).toBe(-2);
  });

  it("advanceBullet reduces life", () => {
    const b = advanceBullet({ x: 0, z: 0, vx: 1, vz: -1, life: 3 });
    expect(b.x).toBe(1);
    expect(b.z).toBe(-1);
    expect(b.life).toBe(2);
  });

  it("isBulletAlive checks bounds + life", () => {
    const bounds = { minX: -10, maxX: 10, minZ: -80, maxZ: 20 };
    expect(isBulletAlive({ x: 0, z: 0, life: 1 }, bounds)).toBe(true);
    expect(isBulletAlive({ x: 0, z: 0, life: 0 }, bounds)).toBe(false);
    expect(isBulletAlive({ x: 50, z: 0, life: 1 }, bounds)).toBe(false);
  });

  it("applyHitToEnemies reduces hp of first hit", () => {
    const { hit, enemies } = applyHitToEnemies(
      { x: 0, z: 0 },
      [{ x: 0.2, z: 0.2, hp: 3 }, { x: 3, z: 3, hp: 3 }]
    );
    expect(hit).toBe(true);
    expect(enemies[0].hp).toBe(2);
    expect(enemies[1].hp).toBe(3);
  });

  it("didHitFriendly detects collision", () => {
    const hit = didHitFriendly({ x: 0, z: 0 }, [{ x: 0.2, z: 0.2 }]);
    expect(hit).toBe(true);
  });

  it("shouldLevelComplete when no enemies + exit reached", () => {
    expect(shouldLevelComplete(0, -50)).toBe(true);
    expect(shouldLevelComplete(1, -50)).toBe(false);
    expect(shouldLevelComplete(0, -10)).toBe(false);
  });
});
