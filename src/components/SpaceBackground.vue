<template>
  <div class="space-background" :class="{ 'space-background--active': active }">
    <div class="space-layer space-layer--0" aria-hidden="true" />
    <div ref="layer1El" class="space-layer space-layer--1" aria-hidden="true" />
    <div class="space-layer-oversized-wrapper" aria-hidden="true">
      <div ref="layer2El" class="space-layer space-layer--2 space-layer--dynamic" />
    </div>
    <div class="space-layer-oversized-wrapper" aria-hidden="true">
      <div ref="layer3El" class="space-layer space-layer--3 space-layer--dynamic" />
    </div>

    <!-- Static ship on the left corridor facing right (no radar, no WASD hint, zero idle loop) -->
    <div ref="shipWrapperEl" class="ship-wrapper" :style="shipWrapperFilterStyle" aria-hidden="true">
      <img
        class="spaceship"
        :src="spaceshipImage"
        alt=""
        width="88"
        height="88"
      />
      <div
        v-if="active"
        class="exhaust"
        :class="{ 'exhaust--active': exhaustIntensity > 0 }"
        :style="exhaustStyle"
      />
    </div>

    <!-- Active minigame HUD — hidden completely when portfolio is open -->
    <div v-if="active" class="game-hud">
      <div ref="scoreDisplayEl" class="score-display">000000</div>
      <button type="button" class="exit-game-btn" @click="$emit('exit')">
        Return to portfolio (Esc)
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref, toRef, onMounted, onBeforeUnmount } from 'vue';
import {
  useSpaceNavigation,
  generateNebulaCanvas,
  generateStarCanvas,
  STAR_LAYER_2_COUNT,
  STAR_LAYER_3_COUNT,
  STAR_APPEARANCE,
} from '../composables/useSpaceNavigation';
import spaceshipImage from '../spaceship/Player-1.2.png';

export default defineComponent({
  name: 'SpaceBackground',
  props: {
    active: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['activate', 'exit'],
  setup(props, { emit }) {
    const activeRef = toRef(props, 'active');
    const disabledRef = toRef(props, 'disabled');

    const {
      speed,
      score,
      registerLayerEl,
      registerShipEl,
      registerScoreEl,
    } = useSpaceNavigation(
      activeRef,
      () => emit('activate'),
      () => emit('exit'),
      disabledRef,
    );

    const layer1El = ref<HTMLElement | null>(null);
    const layer2El = ref<HTMLElement | null>(null);
    const layer3El = ref<HTMLElement | null>(null);
    const shipWrapperEl = ref<HTMLElement | null>(null);
    const scoreDisplayEl = ref<HTMLElement | null>(null);

    const blobUrls: string[] = [];

    onMounted(() => {
      registerLayerEl(1, layer1El.value);
      registerLayerEl(2, layer2El.value);
      registerLayerEl(3, layer3El.value);
      registerShipEl(shipWrapperEl.value);
      registerScoreEl(scoreDisplayEl.value);

      const l1 = layer1El.value;
      const l2 = layer2El.value;
      const l3 = layer3El.value;

      const generateTiles = async () => {
        const [nebula1, nebula2, stars2, stars3] = await Promise.all([
          generateNebulaCanvas(42),
          generateNebulaCanvas(137),
          generateStarCanvas(123, STAR_LAYER_2_COUNT, 1, 1.5, 0.3, 0.6, STAR_APPEARANCE),
          generateStarCanvas(456, STAR_LAYER_3_COUNT, 1.2, 2.2, 0.55, 0.95, STAR_APPEARANCE),
        ]);
        blobUrls.push(nebula1, nebula2, stars2, stars3);

        if (l1) {
          l1.style.backgroundImage = `url(${nebula1}), url(${nebula2})`;
          l1.style.backgroundSize = '4096px 4096px';
        }
        if (l2) l2.style.backgroundImage = `url(${stars2})`;
        if (l3) l3.style.backgroundImage = `url(${stars3})`;
      };

      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => { void generateTiles(); }, { timeout: 300 });
      } else {
        setTimeout(() => { void generateTiles(); }, 0);
      }
    });

    onBeforeUnmount(() => {
      blobUrls.forEach((url) => URL.revokeObjectURL(url));
    });

    const exhaustIntensity = computed(() =>
      activeRef.value ? Math.min(Math.abs(speed.value) / 800, 1) : 0,
    );

    const shipWrapperFilterStyle = computed(() => {
      if (!activeRef.value) {
        return { filter: 'drop-shadow(0 0 6px rgba(236, 234, 226, 0.14))' };
      }
      const ei = Math.round(exhaustIntensity.value * 20) / 20;
      const filter = ei < 0.01
        ? 'drop-shadow(0 0 6px rgba(236, 234, 226, 0.18))'
        : `drop-shadow(0 0 ${Math.round(8 + ei * 14)}px rgba(234, 179, 8, ${(0.28 + ei * 0.35).toFixed(2)}))`;
      return { filter };
    });

    const exhaustStyle = computed(() => {
      const i = exhaustIntensity.value;
      const height = i > 0.05 ? Math.floor(14 + i * 22) : 0;
      return {
        opacity: i > 0.05 ? (0.65 + i * 0.35).toFixed(2) : 0,
        height: `${height}px`,
        width: `${Math.floor(4 + i * 10)}px`,
        marginLeft: `${Math.floor(-2 - i * 5)}px`,
        marginTop: '0px',
        transition: 'opacity 80ms linear, height 120ms ease-out, width 120ms ease-out',
        background: i > 0.05 ? '#EAB308' : 'transparent',
      };
    });

    return {
      layer1El,
      layer2El,
      layer3El,
      shipWrapperEl,
      scoreDisplayEl,
      shipWrapperFilterStyle,
      exhaustStyle,
      exhaustIntensity,
      spaceshipImage,
      score,
    };
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';

.space-background {
  position: fixed;
  inset: 0;
  overflow: clip;
  z-index: 0;
  pointer-events: none;
  background: var(--color-space);
}

.space-layer {
  position: absolute;
  inset: 0;
  background-repeat: repeat;
}

.space-layer--0 {
  background:
    radial-gradient(ellipse at 12% 50%, #111722 0%, #07090D 58%),
    linear-gradient(180deg, #07090D 0%, #06080B 100%);
}

.space-layer--1 {
  opacity: 0.85;
}

.space-layer-oversized-wrapper {
  position: absolute;
  inset: 0;
  overflow: clip;
}

.space-layer--dynamic {
  position: absolute;
  top: -2048px;
  left: -2048px;
  width: calc(100% + 4096px);
  height: calc(100% + 4096px);
  background-size: 4096px 4096px;
  will-change: transform;
}

.ship-wrapper {
  position: fixed;
  left: clamp(18px, 2.2vw, 38px);
  top: 50%;
  width: 88px;
  height: 88px;
  z-index: 1;
  transform: translateY(-50%) rotate(90deg);
  pointer-events: none;

  @media (max-width: 1279px) {
    display: none;
  }
}

.space-background--active .ship-wrapper {
  @media (max-width: 1279px) {
    display: block;
  }
}

.spaceship {
  position: absolute;
  inset: 0;
  width: 88px;
  height: 88px;
  object-fit: contain;
  pointer-events: none;
}

.game-hud {
  position: fixed;
  top: 24px;
  right: 24px;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  z-index: 200;
  pointer-events: auto;
}

.score-display {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.14em;
  padding: 0.45rem 0.75rem;
  border: 1px solid var(--color-border-strong);
  background: rgba(11, 13, 18, 0.9);
}

.exit-game-btn {
  appearance: none;
  padding: 0.5rem 0.95rem;
  background: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-strong);
  font-family: var(--font-display);
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  transition: background var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);

  &:hover {
    background: var(--color-amber);
    border-color: var(--color-amber);
    color: var(--color-amber-ink);
  }
}

.exhaust {
  position: absolute;
  left: 50%;
  top: 105%;
  transform-origin: center top;
  pointer-events: none;
}

.exhaust--active {
  animation: exhaustPulse 280ms ease-in-out infinite alternate;
}

@keyframes exhaustPulse {
  from {
    transform: scaleX(0.9) scaleY(0.92);
    filter: brightness(0.85);
  }
  to {
    transform: scaleX(1.08) scaleY(1.06);
    filter: brightness(1.05);
  }
}

@media (prefers-reduced-motion: reduce) {
  .exhaust--active {
    animation: none;
  }
}
</style>
