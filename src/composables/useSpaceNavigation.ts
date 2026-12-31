import {
  ref,
  watch,
  onMounted,
  onBeforeUnmount,
  type Ref,
} from 'vue';
import powerUpImage from '../spaceship/Power Up.png';

// ============================================================
// Physics constants (right-facing ship, right -> left flow)
// ============================================================
export const THRUST_ACCELERATION = 420; // px/s²
export const BRAKE_ACCELERATION = 300; // px/s²
export const TURN_RATE = 180; // deg/s
export const MAX_SPEED = 800; // px/s
export const DAMPING = 1.2; // exponential decay factor
export const LAYER_SPEEDS = [0, 0.05, 0.2, 1.0];
export const TILE_SIZE = 4096;

// ============================================================
// Frame cap constants
// ============================================================
export const FRAME_INTERVAL = 1000 / 30;
export const IDLE_THRESHOLD = 5000;
export const IDLE_SPEED_THRESHOLD = 1;

// ============================================================
// Collectible item constants
// ============================================================
export const ITEM_SPAWN_MIN_MS = 2200;
export const ITEM_SPAWN_MAX_MS = 4000;
export const ITEM_CAP = 10;
export const ITEM_SCORE_VALUE = 100;
export const ITEM_SIZE = 56;
export const SHIP_HITBOX = 104;
export const DESPAWN_MARGIN = 120;

// ============================================================
// Starfield configuration
// ============================================================
export const STAR_LAYER_2_COUNT = 650;
export const STAR_LAYER_3_COUNT = 220;

export interface StarAppearanceConfig {
  color: string;
  brightness: number;
  sizeMultiplier: number;
}

export const STAR_APPEARANCE: StarAppearanceConfig = {
  color: '236, 234, 226',
  brightness: 1.4,
  sizeMultiplier: 1.75,
};

export interface CollectibleItem {
  el: HTMLElement;
  localX: number;
  localY: number;
}

export interface LayerOffset {
  x: number;
  y: number;
}

export interface SpaceNavigationState {
  isDesktop: Ref<boolean>;
  isCapped: Ref<boolean>;
  registerLayerEl: (index: number, el: HTMLElement | null) => void;
  registerShipEl: (el: HTMLElement | null) => void;
  registerScoreEl: (el: HTMLElement | null) => void;
  speed: Ref<number>;
  score: Ref<number>;
}

export interface KeyState {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
}

export interface PhysicsState {
  heading: number;
  speed: number;
  layerOffsets: LayerOffset[];
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function wrapOffset(value: number, tileSize: number): number {
  return ((value % tileSize) + tileSize) % tileSize;
}

/**
 * Ship starts on the left facing RIGHT (heading = 0 deg -> CSS rotate(90deg)).
 * Thrusting forward (W) moves world layers opposite the heading so stars and
 * items scroll RIGHT -> LEFT toward the ship.
 */
export function physicsStep(
  keys: KeyState,
  state: PhysicsState,
  dt: number,
): PhysicsState {
  const turn = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  state.heading += turn * TURN_RATE * dt;

  const thrust = (keys.up ? 1 : 0) - (keys.down ? 1 : 0);
  if (thrust > 0) {
    state.speed += THRUST_ACCELERATION * dt;
  } else if (thrust < 0) {
    state.speed -= BRAKE_ACCELERATION * dt;
  }

  state.speed *= Math.max(0, 1 - DAMPING * dt);
  state.speed = clamp(state.speed, -MAX_SPEED, MAX_SPEED);

  const headingRad = (state.heading * Math.PI) / 180;
  const dx = Math.cos(headingRad) * state.speed * dt;
  const dy = Math.sin(headingRad) * state.speed * dt;

  for (let i = 0; i < state.layerOffsets.length; i++) {
    const layerSpeed = LAYER_SPEEDS[i] ?? 0;
    state.layerOffsets[i].x = wrapOffset(state.layerOffsets[i].x - dx * layerSpeed, TILE_SIZE);
    state.layerOffsets[i].y = wrapOffset(state.layerOffsets[i].y - dy * layerSpeed, TILE_SIZE);
  }

  return state;
}

export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CANVAS_TILE = 4096;

export function generateStarCanvas(
  seed: number,
  count: number,
  minSize: number,
  maxSize: number,
  minOpacity: number,
  maxOpacity: number,
  appearance: StarAppearanceConfig = STAR_APPEARANCE,
): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_TILE;
  canvas.height = CANVAS_TILE;
  const ctx = canvas.getContext('2d')!;

  const { color, brightness, sizeMultiplier } = appearance;
  const cappedBrightness = Math.max(0, Math.min(2, brightness));
  const cappedSize = Math.max(0.1, Math.min(4, sizeMultiplier));

  const rnd = mulberry32(seed);
  for (let i = 0; i < count; i += 1) {
    const x = rnd() * CANVAS_TILE;
    const y = rnd() * CANVAS_TILE;
    const r = ((minSize + rnd() * (maxSize - minSize)) / 2) * cappedSize;
    const rawOpacity = minOpacity + rnd() * (maxOpacity - minOpacity);
    const opacity = Math.max(0, Math.min(1, rawOpacity * cappedBrightness));

    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(${color},${opacity.toFixed(3)})`);
    grad.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      resolve(URL.createObjectURL(blob!));
    }, 'image/png');
  });
}

export function generateNebulaCanvas(seed: number): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_TILE;
  canvas.height = CANVAS_TILE;
  const ctx = canvas.getContext('2d')!;

  const rnd = mulberry32(seed);
  const count = 5 + Math.floor(rnd() * 4);
  const palette = [
    [37, 99, 235, 0.035],
    [148, 163, 184, 0.025],
    [234, 179, 8, 0.02],
  ] as const;

  for (let i = 0; i < count; i += 1) {
    const x = rnd() * CANVAS_TILE;
    const y = rnd() * CANVAS_TILE;
    const r = 200 + rnd() * 200;
    const [pr, pg, pb, pa] = palette[Math.floor(rnd() * palette.length)];

    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(${pr},${pg},${pb},${pa})`);
    grad.addColorStop(0.7, `rgba(${pr},${pg},${pb},0)`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      resolve(URL.createObjectURL(blob!));
    }, 'image/png');
  });
}

export function useSpaceNavigation(
  active: Ref<boolean>,
  onSecretActivate?: () => void,
  onSecretExit?: () => void,
  disabled?: Ref<boolean>,
): SpaceNavigationState {
  const isDesktop = ref(
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine)').matches
      : false,
  );
  const isCapped = ref(false);
  const speed = ref(0);
  const score = ref(0);

  const prefersReducedMotion = ref(
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const physics: PhysicsState = {
    heading: 0,
    speed: 0,
    layerOffsets: LAYER_SPEEDS.map(() => ({ x: 0, y: 0 })),
  };

  const layerEls: (HTMLElement | null)[] = [null, null, null, null];
  let shipEl: HTMLElement | null = null;
  let scoreEl: HTMLElement | null = null;

  const items: CollectibleItem[] = [];
  const LAYER3_INDEX = 3;
  let spawnAccumulator = 0;
  let spawnThreshold = ITEM_SPAWN_MIN_MS + Math.random() * (ITEM_SPAWN_MAX_MS - ITEM_SPAWN_MIN_MS);

  const keys: KeyState = {
    up: false,
    down: false,
    left: false,
    right: false,
  };

  function registerLayerEl(index: number, el: HTMLElement | null): void {
    layerEls[index] = el;
  }

  function registerShipEl(el: HTMLElement | null): void {
    shipEl = el;
    if (shipEl) {
      shipEl.style.transform = 'translateY(-50%) rotate(90deg)';
    }
  }

  function registerScoreEl(el: HTMLElement | null): void {
    scoreEl = el;
    if (scoreEl) {
      scoreEl.innerText = String(score.value).padStart(6, '0');
    }
  }

  function clearItems(): void {
    items.forEach((item) => item.el.remove());
    items.length = 0;
    spawnAccumulator = 0;
  }

  function resetRestingPose(): void {
    keys.up = false;
    keys.down = false;
    keys.left = false;
    keys.right = false;
    physics.heading = 0;
    physics.speed = 0;
    speed.value = 0;
    clearItems();
    if (shipEl) {
      shipEl.style.transform = 'translateY(-50%) rotate(90deg)';
    }
  }

  function spawnItem(): void {
    const layer3 = layerEls[LAYER3_INDEX];
    if (!layer3) return;

    let item: CollectibleItem;
    if (items.length >= ITEM_CAP) {
      item = items.shift()!;
    } else {
      const el = document.createElement('img');
      el.src = powerUpImage;
      el.style.position = 'absolute';
      el.style.width = `${ITEM_SIZE}px`;
      el.style.height = `${ITEM_SIZE}px`;
      el.style.pointerEvents = 'none';
      el.style.willChange = 'transform';
      layer3.appendChild(el);
      item = { el, localX: 0, localY: 0 };
    }

    // Spawn AHEAD of the ship along +heading (right side entering right -> left)
    const shipRect = shipEl?.getBoundingClientRect();
    const shipScreenX = shipRect ? shipRect.left + shipRect.width / 2 : 68;
    const shipScreenY = shipRect ? shipRect.top + shipRect.height / 2 : window.innerHeight * 0.5;
    const headingRad = (physics.heading * Math.PI) / 180;
    const spawnAngle = headingRad + (Math.random() * 2 - 1) * (Math.PI / 10);
    const distance = Math.max(window.innerWidth * 0.95, 900) + Math.random() * 600;

    const spawnScreenX = shipScreenX + Math.cos(spawnAngle) * distance;
    const spawnScreenY = shipScreenY + Math.sin(spawnAngle) * distance;

    const offset3 = physics.layerOffsets[LAYER3_INDEX];
    const localX = spawnScreenX - offset3.x + 2048;
    const localY = spawnScreenY - offset3.y + 2048;

    item.el.style.left = `${localX}px`;
    item.el.style.top = `${localY}px`;
    item.localX = localX;
    item.localY = localY;

    items.push(item);
  }

  function spawnTick(dt: number): void {
    spawnAccumulator += dt * 1000;
    if (spawnAccumulator >= spawnThreshold) {
      spawnAccumulator = 0;
      spawnThreshold = ITEM_SPAWN_MIN_MS + Math.random() * (ITEM_SPAWN_MAX_MS - ITEM_SPAWN_MIN_MS);
      spawnItem();
    }
  }

  function isFormTarget(target: EventTarget | null): boolean {
    const el = target as HTMLElement | null;
    return Boolean(
      el &&
      (el.tagName === 'INPUT' ||
        el.tagName === 'TEXTAREA' ||
        el.tagName === 'SELECT' ||
        el.isContentEditable),
    );
  }

  function applyKey(key: string, pressed: boolean): boolean {
    switch (key) {
      case 'w':
      case 'W':
        keys.up = pressed;
        return true;
      case 's':
      case 'S':
        keys.down = pressed;
        return true;
      case 'a':
      case 'A':
        keys.left = pressed;
        return true;
      case 'd':
      case 'D':
        keys.right = pressed;
        return true;
      default:
        return false;
    }
  }

  const onKeyDown = (event: KeyboardEvent): void => {
    if (disabled?.value) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (isFormTarget(event.target)) return;

    if (event.key === 'Escape' && active.value) {
      event.preventDefault();
      onSecretExit?.();
      return;
    }

    const isMoveKey = applyKey(event.key, true);
    if (!isMoveKey) return;

    event.preventDefault();
    lastInputTime = performance.now();

    if (!active.value && isDesktop.value && !prefersReducedMotion.value) {
      onSecretActivate?.();
    }
  };

  const onKeyUp = (event: KeyboardEvent): void => {
    if (applyKey(event.key, false) && active.value) {
      event.preventDefault();
    }
  };

  function flushDOM(): void {
    for (let i = 1; i < LAYER_SPEEDS.length; i++) {
      const el = layerEls[i];
      if (!el) continue;
      if (i === 1) {
        const ox = physics.layerOffsets[i].x.toFixed(2);
        const oy = physics.layerOffsets[i].y.toFixed(2);
        el.style.backgroundPosition = `${ox}px ${oy}px`;
      } else {
        const tx = (physics.layerOffsets[i].x - 2048).toFixed(2);
        const ty = (physics.layerOffsets[i].y - 2048).toFixed(2);
        el.style.transform = `translate(${tx}px, ${ty}px)`;
      }
    }

    if (shipEl) {
      shipEl.style.transform = `translateY(-50%) rotate(${(physics.heading + 90).toFixed(2)}deg)`;
    }

    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const offset3 = physics.layerOffsets[LAYER3_INDEX];
    const shipRect = shipEl?.getBoundingClientRect();
    const shipCX = shipRect ? shipRect.left + shipRect.width / 2 : 68;
    const shipCY = shipRect ? shipRect.top + shipRect.height / 2 : viewportH * 0.5;
    const shipHitboxX = shipCX - SHIP_HITBOX / 2;
    const shipHitboxY = shipCY - SHIP_HITBOX / 2;

    for (let i = items.length - 1; i >= 0; i--) {
      const item = items[i];
      const screenX = item.localX + offset3.x - 2048;
      const screenY = item.localY + offset3.y - 2048;
      const itemCX = screenX + ITEM_SIZE / 2;
      const itemCY = screenY + ITEM_SIZE / 2;

      if (
        screenX < -ITEM_SIZE - DESPAWN_MARGIN ||
        screenX > viewportW + 2400 ||
        screenY < -ITEM_SIZE - 800 ||
        screenY > viewportH + 800
      ) {
        item.el.remove();
        items.splice(i, 1);
        continue;
      }

      if (
        itemCX > shipHitboxX &&
        itemCX < shipHitboxX + SHIP_HITBOX &&
        itemCY > shipHitboxY &&
        itemCY < shipHitboxY + SHIP_HITBOX
      ) {
        score.value += ITEM_SCORE_VALUE;
        item.el.remove();
        items.splice(i, 1);
      }
    }

    if (scoreEl) {
      scoreEl.innerText = String(score.value).padStart(6, '0');
    }
  }

  function step(dt: number): void {
    const prevX = physics.layerOffsets[LAYER3_INDEX].x;
    const prevY = physics.layerOffsets[LAYER3_INDEX].y;

    physicsStep(keys, physics, dt);

    const newX = physics.layerOffsets[LAYER3_INDEX].x;
    const newY = physics.layerOffsets[LAYER3_INDEX].y;
    const dx = newX - prevX;
    const dy = newY - prevY;

    if (dx > TILE_SIZE / 2) {
      for (const item of items) {
        item.localX -= TILE_SIZE;
        item.el.style.left = `${item.localX}px`;
      }
    } else if (dx < -TILE_SIZE / 2) {
      for (const item of items) {
        item.localX += TILE_SIZE;
        item.el.style.left = `${item.localX}px`;
      }
    }
    if (dy > TILE_SIZE / 2) {
      for (const item of items) {
        item.localY -= TILE_SIZE;
        item.el.style.top = `${item.localY}px`;
      }
    } else if (dy < -TILE_SIZE / 2) {
      for (const item of items) {
        item.localY += TILE_SIZE;
        item.el.style.top = `${item.localY}px`;
      }
    }

    spawnTick(dt);
    speed.value = physics.speed;
    flushDOM();
  }

  let rafId: number | null = null;
  let lastTime: number | null = null;
  let frameAccumulator = 0;
  let lastInputTime = 0;
  let mediaQuery: MediaQueryList | null = null;
  let reducedMotionQuery: MediaQueryList | null = null;

  function startLoop(): void {
    if (rafId !== null) return;
    lastTime = null;
    lastInputTime = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  function stopLoop(): void {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = null;
  }

  function isIdle(): boolean {
    const noKeysHeld = !keys.up && !keys.down && !keys.left && !keys.right;
    if (noKeysHeld && Math.abs(physics.speed) < IDLE_SPEED_THRESHOLD) return true;
    return performance.now() - lastInputTime > IDLE_THRESHOLD;
  }

  function loop(time: number): void {
    if (!active.value) {
      stopLoop();
      return;
    }
    if (lastTime === null) {
      lastTime = time;
    }
    const dt = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;

    if (document.hidden || isIdle()) {
      if (!isCapped.value) isCapped.value = true;
      frameAccumulator += dt * 1000;
      if (frameAccumulator < FRAME_INTERVAL) {
        rafId = requestAnimationFrame(loop);
        return;
      }
      frameAccumulator = 0;
    } else {
      if (isCapped.value) isCapped.value = false;
      frameAccumulator = 0;
    }

    step(dt);
    rafId = requestAnimationFrame(loop);
  }

  const onMediaChange = (event: MediaQueryListEvent): void => {
    isDesktop.value = event.matches;
  };

  const onReducedMotionChange = (event: MediaQueryListEvent): void => {
    prefersReducedMotion.value = event.matches;
  };

  const onVisibilityChange = (): void => {
    if (document.hidden) {
      stopLoop();
    } else if (active.value && isDesktop.value && !prefersReducedMotion.value) {
      startLoop();
    }
  };

  onMounted(() => {
    if (typeof window === 'undefined') return;

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('visibilitychange', onVisibilityChange);

    mediaQuery = window.matchMedia('(pointer: fine)');
    isDesktop.value = mediaQuery.matches;
    mediaQuery.addEventListener('change', onMediaChange);

    reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotion.value = reducedMotionQuery.matches;
    reducedMotionQuery.addEventListener('change', onReducedMotionChange);

    watch(
      [active, isDesktop, prefersReducedMotion],
      ([isActive, desktop, reduced]) => {
        if (isActive && desktop && !reduced && !document.hidden) {
          startLoop();
        } else {
          stopLoop();
          if (!isActive) {
            resetRestingPose();
          }
        }
      },
      { immediate: true },
    );
  });

  onBeforeUnmount(() => {
    if (typeof window === 'undefined') return;
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('visibilitychange', onVisibilityChange);
    mediaQuery?.removeEventListener('change', onMediaChange);
    reducedMotionQuery?.removeEventListener('change', onReducedMotionChange);
    stopLoop();
    clearItems();
  });

  return {
    isDesktop,
    isCapped,
    speed,
    score,
    registerLayerEl,
    registerShipEl,
    registerScoreEl,
  };
}
