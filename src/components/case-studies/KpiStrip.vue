<template>
  <section class="kpi-strip-wrapper" aria-label="Key metrics">
    <div class="kpi-grid">
      <div
        v-for="item in items"
        :key="item.label"
        :class="['kpi-cell', { 'kpi-cell--highlight': item.highlight }]"
      >
        <div class="kpi-value font-display">{{ item.value }}</div>
        <div class="kpi-label">{{ item.label }}</div>
        <div class="kpi-sublabel">{{ item.sublabel }}</div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { KpiItem } from '@/data/abductDestroyCaseStudies';

export default defineComponent({
  name: 'KpiStrip',
  props: {
    items: {
      type: Array as PropType<KpiItem[]>,
      required: true,
    },
  },
});
</script>

<style scoped lang="less">
@import '../../css/variables.less';

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(195px, 1fr));
  border-top: 1px solid var(--color-border-strong);
  border-left: 1px solid var(--color-border-strong);
  background: var(--color-surface);
}

.kpi-cell {
  display: flex;
  flex-direction: column;
  gap: var(--space-1-5);
  padding: var(--space-4) var(--space-5);
  border-right: 1px solid var(--color-border-strong);
  border-bottom: 1px solid var(--color-border-strong);
  background: transparent;

  &--highlight {
    background: rgba(37, 99, 235, 0.08);
  }
}

.kpi-value {
  font-size: clamp(1.3rem, 1.9vw, 1.6rem);
  font-weight: 700;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
}

.kpi-cell--highlight .kpi-value {
  color: var(--color-amber);
}

.kpi-label {
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.kpi-sublabel {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--color-text-secondary);
  font-variant-numeric: tabular-nums;
}
</style>
