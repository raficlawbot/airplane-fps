export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function movePlayer(pos, dir, speed, bounds) {
  const next = {
    x: clamp(pos.x + dir.x * speed, bounds.minX, bounds.maxX),
    z: clamp(pos.z + dir.z * speed, bounds.minZ, bounds.maxZ),
  };
  return next;
}

export function advanceBullet(bullet) {
  return {
    ...bullet,
    x: bullet.x + bullet.vx,
    z: bullet.z + bullet.vz,
    life: bullet.life - 1,
  };
}

export function isBulletAlive(bullet, bounds) {
  return (
    bullet.life > 0 &&
    bullet.x >= bounds.minX &&
    bullet.x <= bounds.maxX &&
    bullet.z >= bounds.minZ &&
    bullet.z <= bounds.maxZ
  );
}

export function hitSphere(a, b, radius) {
  const dx = a.x - b.x;
  const dz = a.z - b.z;
  return dx * dx + dz * dz <= radius * radius;
}

export function applyHitToEnemies(bullet, enemies, radius = 0.8) {
  let hit = false;
  const updated = enemies.map((e) => {
    if (!hit && hitSphere(bullet, e, radius)) {
      hit = true;
      return { ...e, hp: e.hp - 1 };
    }
    return e;
  });
  return { hit, enemies: updated };
}

export function didHitFriendly(bullet, friendlies, radius = 0.8) {
  return friendlies.some((f) => hitSphere(bullet, f, radius));
}

export function shouldLevelComplete(enemiesRemaining, playerZ) {
  return enemiesRemaining === 0 && playerZ < -45;
}
