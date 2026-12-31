<template>
  <div class="section-header-wrapper">
    <h2 class="section-header">{{ title }}</h2>
    <p v-if="tagline" class="header-tagline">
      {{ tagline }}
    </p>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'SectionHeader',
  props: {
    title: {
      type: String,
      required: true,
    },
    tagline: {
      type: String,
      default: '',
    },
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';
@import '../css/design-system.less';

.section-header-wrapper {
  margin-bottom: var(--space-8);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border-strong);
}

.section-header {
  color: var(--color-text-primary);
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin: 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(1.5rem, 2.5vw, 2.05rem);
}

.header-tagline {
  margin: var(--space-2) 0 0;
  font-size: 1.0625rem;
  color: var(--color-text-secondary);
  max-width: 64ch;
  line-height: 1.6;
}
</style>
