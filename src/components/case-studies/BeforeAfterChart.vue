<template>
  <div class="chart-panel">
    <div class="chart-header">
      <div>
        <h3 class="chart-title font-display">Quest 2 Telemetry</h3>
        <p class="chart-subtitle">
          Standalone Meta Quest 2 hardware averages before and after the shader and URP optimization pass.
        </p>
      </div>
    </div>

    <div class="chart-body">
      <div v-for="row in quest2Rows" :key="row.label" class="metric-group">
        <div class="metric-group-head">
          <span class="metric-group-label">{{ row.label }}</span>
          <span class="metric-delta">
            {{ formatRange(row.beforeMin, row.beforeMax, row.unit) }} →
            {{ formatRange(row.afterMin, row.afterMax, row.unit) }}
          </span>
        </div>

        <div class="bar-track-row">
          <span class="bar-phase">Before</span>
          <div class="bar-track" :aria-label="`${row.label} before optimization`">
            <div
              class="bar-fill bar-fill--before"
              :style="{ width: `${pct(row.beforeMax, row.scaleMax)}%` }"
            >
              <span
                v-if="row.beforeMin < row.beforeMax"
                class="bar-range-cap"
                :style="{ left: `${pct(row.beforeMin, row.beforeMax)}%` }"
              ></span>
            </div>
          </div>
          <span class="bar-value">{{ formatRange(row.beforeMin, row.beforeMax, row.unit) }}</span>
        </div>

        <div class="bar-track-row">
          <span class="bar-phase">After</span>
          <div class="bar-track" :aria-label="`${row.label} after optimization`">
            <div
              class="bar-fill bar-fill--after"
              :style="{ width: `${pct(row.afterMax, row.scaleMax)}%` }"
            >
              <span
                v-if="row.afterMin < row.afterMax"
                class="bar-range-cap"
                :style="{ left: `${pct(row.afterMin, row.afterMax)}%` }"
              ></span>
            </div>
          </div>
          <span class="bar-value bar-value--after">{{ formatRange(row.afterMin, row.afterMax, row.unit) }}</span>
        </div>
      </div>

      <p class="chart-footnote">
        Standalone Meta Quest 2 averages before and after the shader and URP optimization pass. Shaded end-caps mark reported min–max ranges.
      </p>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { Quest2MetricRow } from '@/data/abductDestroyCaseStudies';

export default defineComponent({
  name: 'BeforeAfterChart',
  props: {
    quest2Rows: {
      type: Array as PropType<Quest2MetricRow[]>,
      required: true,
    },
  },
  setup() {
    const pct = (value: number, max: number) => Math.max(0, Math.min(100, (value / max) * 100));

    const formatRange = (min: number, max: number, unit: string) => {
      if (min === max) return `~${min}${unit === '%' ? '%' : ` ${unit}`}`;
      return `${min}–${max}${unit === '%' ? '%' : ` ${unit}`}`;
    };

    return {
      pct,
      formatRange,
    };
  },
});
</script>

<style scoped lang="less">
@import '../../css/variables.less';

.chart-panel {
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  padding: var(--space-6);
}

.chart-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
  margin-bottom: var(--space-6);
}

.chart-title {
  margin: 0 0 var(--space-1);
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.chart-subtitle {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.chart-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.metric-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.metric-group-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-2);
}

.metric-group-label {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.metric-delta {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-amber);
  font-variant-numeric: tabular-nums;
}

.bar-track-row {
  display: grid;
  grid-template-columns: 3.75rem minmax(0, 1fr) 5.75rem;
  align-items: center;
  gap: var(--space-3);
}

.bar-phase {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.bar-track {
  position: relative;
  height: 16px;
  background: var(--color-bg);
  border: 1px solid var(--color-border-strong);
  overflow: hidden;
}

.bar-fill {
  position: relative;
  height: 100%;
  transition: width var(--transition-slow);

  &--before {
    background: #8D7440;
  }

  &--after {
    background: var(--color-cobalt);
  }
}

.bar-range-cap {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  background: rgba(236, 234, 226, 0.18);
  border-left: 1px dashed rgba(236, 234, 226, 0.8);
}

.bar-value {
  text-align: right;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--color-text-secondary);
  font-variant-numeric: tabular-nums;

  &--after {
    color: var(--color-text-primary);
    font-weight: 600;
  }
}

.chart-footnote {
  margin: 0;
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  line-height: 1.5;
  color: var(--color-text-muted);
}

@media (prefers-reduced-motion: reduce) {
  .bar-fill {
    transition: none;
  }
}
</style>
