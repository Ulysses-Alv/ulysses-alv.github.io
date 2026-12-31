<template>
  <section class="comparison-section" aria-labelledby="comparison-heading">
    <div class="comparison-header">
      <h2 id="comparison-heading" class="comparison-title font-display">
        Quest 2 Optimization Pass — Before vs. After
      </h2>
      <p class="comparison-copy">
        Side-by-side comparison metrics from the standalone Meta Quest 2 URP and shader optimization pass.
      </p>
    </div>

    <div v-if="beforeSrc && afterSrc" class="video-grid">
      <figure class="video-frame">
        <video :src="beforeSrc" controls muted loop playsinline preload="metadata" class="comparison-video" />
        <figcaption class="video-caption">
          <strong>Before Optimization</strong>
          <span class="caption-stats">Avg 90–95% GPU · ~50 FPS</span>
        </figcaption>
      </figure>
      <figure class="video-frame">
        <video :src="afterSrc" controls muted loop playsinline preload="metadata" class="comparison-video" />
        <figcaption class="video-caption">
          <strong>After Optimization</strong>
          <span class="caption-stats caption-stats--after">Avg 70–80% GPU · 65–70 FPS</span>
        </figcaption>
      </figure>
    </div>

    <div v-else class="fallback-layout">
      <div class="summary-pair" aria-label="Before and after optimization snapshots">
        <div class="snapshot snapshot--before">
          <div class="snapshot-phase font-mono">Pre-Optimization Capture Profile</div>
          <div class="snapshot-stat font-display">90–95% GPU · ~50 FPS</div>
          <p class="snapshot-note">
            Stereo <code>_CameraOpaqueTexture</code> resolves active, Lit explosion VFX, un-audited MPB ejections, and 642.24 MiB source assets.
          </p>
        </div>
        <div class="snapshot snapshot--after">
          <div class="snapshot-phase font-mono">Post-Optimization Capture Profile</div>
          <div class="snapshot-stat font-display">70–80% GPU · 65–70 FPS</div>
          <p class="snapshot-note">
            Tile-local URP forward path, Unlit VFX &amp; procedural shaders, selective SRP Batcher audit, and 516.12 MiB source assets (-126.12 MiB).
          </p>
        </div>
      </div>

      <BeforeAfterChart :quest2-rows="quest2Rows" />
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { Quest2MetricRow } from '@/data/abductDestroyCaseStudies';
import BeforeAfterChart from './BeforeAfterChart.vue';

export default defineComponent({
  name: 'VideoComparisonSlot',
  components: { BeforeAfterChart },
  props: {
    beforeSrc: {
      type: String,
      default: '',
    },
    afterSrc: {
      type: String,
      default: '',
    },
    quest2Rows: {
      type: Array as PropType<Quest2MetricRow[]>,
      required: true,
    },
  },
});
</script>

<style scoped lang="less">
@import '../../css/variables.less';

.comparison-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.comparison-header {
  display: flex;
  flex-direction: column;
  gap: var(--space-1-5);
}

.comparison-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.comparison-copy {
  margin: 0;
  max-width: 70ch;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.video-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.video-frame {
  margin: 0;
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
}

.comparison-video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #07090D;
}

.video-caption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-sm);
  color: var(--color-text-primary);
}

.caption-stats {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--color-amber);
  font-variant-numeric: tabular-nums;

  &--after {
    color: var(--color-accent);
  }
}

.fallback-layout {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.summary-pair {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  border-top: 1px solid var(--color-border-strong);
  border-left: 1px solid var(--color-border-strong);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.snapshot {
  padding: var(--space-5);
  border-right: 1px solid var(--color-border-strong);
  border-bottom: 1px solid var(--color-border-strong);
  background: var(--color-surface);

  &--before {
    background: rgba(234, 179, 8, 0.05);
  }

  &--after {
    background: rgba(37, 99, 235, 0.07);
  }
}

.snapshot-phase {
  font-size: 0.6875rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  margin-bottom: var(--space-2);
}

.snapshot-stat {
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  margin-bottom: var(--space-2);
}

.snapshot--before .snapshot-stat {
  color: var(--color-amber);
}

.snapshot--after .snapshot-stat {
  color: var(--color-accent);
}

.snapshot-note {
  margin: 0;
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-text-secondary);

  code {
    font-family: var(--font-mono);
    font-size: 0.85em;
    color: var(--color-text-primary);
  }
}
</style>
