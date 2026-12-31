<template>
  <section class="ownership-panel" aria-labelledby="ownership-heading">
    <div class="ownership-header">
      <div>
        <h2 id="ownership-heading" class="ownership-title font-display">
          Stack &amp; Engineering Ownership
        </h2>
        <p class="ownership-subtitle">
          Main-branch repository shares ({{ timeline }}). I reviewed and merged ~95% of team PRs to keep Quest performance, tests, and scene changes clean.
        </p>
      </div>
    </div>

    <div class="ownership-bars">
      <div
        v-for="item in metrics"
        :key="item.metric"
        :class="['own-row', { 'own-row--emphasis': item.emphasis }]"
      >
        <div class="own-label-col">
          <span class="own-label">{{ item.metric }}</span>
        </div>
        <div class="own-track" :aria-label="`${item.metric}: ${item.displayPct || `${item.pct.toFixed(1)}%`}`">
          <div class="own-fill" :style="{ width: `${item.pct}%` }"></div>
        </div>
        <span class="own-pct">{{ item.displayPct || `${item.pct.toFixed(1)}%` }}</span>
      </div>
    </div>

    <div class="stack-row">
      <span v-for="tech in stack" :key="tech" class="stack-pill">{{ tech }}</span>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { OwnershipMetric } from '@/data/abductDestroyCaseStudies';

export default defineComponent({
  name: 'OwnershipBreakdown',
  props: {
    metrics: {
      type: Array as PropType<OwnershipMetric[]>,
      required: true,
    },
    stack: {
      type: Array as PropType<string[]>,
      required: true,
    },
    timeline: {
      type: String,
      required: true,
    },
  },
});
</script>

<style scoped lang="less">
@import '../../css/variables.less';

.ownership-panel {
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  padding: var(--space-6);
}

.ownership-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.ownership-title {
  margin: 0 0 var(--space-2);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.ownership-subtitle {
  margin: 0;
  max-width: 72ch;
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-text-secondary);

  code {
    font-family: var(--font-mono);
    font-size: 0.85em;
    color: var(--color-amber);
  }
}

.ownership-bars {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.own-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-2);
  align-items: center;

  @media (min-width: 768px) {
    grid-template-columns: 17rem minmax(0, 1fr) 4.25rem;
    gap: var(--space-4);
  }
}

.own-label-col {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-2);
}

.own-label {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
}

.own-row--emphasis .own-label {
  color: var(--color-amber);
  font-weight: 600;
}

.own-track {
  height: 12px;
  background: var(--color-bg);
  border: 1px solid var(--color-border-strong);
  overflow: hidden;
}

.own-fill {
  height: 100%;
  background: var(--color-accent);
}

.own-row--emphasis .own-fill {
  background: var(--color-amber);
}

.own-pct {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;

  @media (min-width: 768px) {
    text-align: right;
  }
}

.stack-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-border);
}

.stack-pill {
  padding: 0.22rem 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--color-text-secondary);
  background: var(--color-bg);
  border: 1px solid var(--color-border-strong);
}
</style>
