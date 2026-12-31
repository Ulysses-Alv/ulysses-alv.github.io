<template>
  <div class="portal-card">
    <div class="card-content">
      <div class="card-header">
        <h3 class="card-title font-display">{{ title }}</h3>
        <span v-if="tag" class="pill-accent">{{ tag }}</span>
      </div>

      <p class="card-description">{{ shortDescription }}</p>

      <div v-if="techStack && techStack.length" class="card-tech">
        <span v-for="tech in techStack" :key="tech" class="tech-pill">
          {{ tech }}
        </span>
      </div>

      <div class="card-actions">
        <router-link
          v-if="isInternalUrl"
          :to="externalUrl"
          class="card-btn card-btn--primary"
        >
          {{ actionText || 'Read more' }}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </router-link>
        <a
          v-else
          :href="externalUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="card-btn card-btn--primary"
        >
          {{ actionText || 'Launch' }}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </a>

        <a
          v-if="githubUrl"
          :href="githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="card-btn card-btn--ghost"
          aria-label="View source code on GitHub"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          Source
        </a>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';

export default defineComponent({
  name: 'PortalCard',
  props: {
    title: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      default: '',
    },
    externalUrl: {
      type: String,
      required: true,
    },
    githubUrl: {
      type: String,
      default: undefined,
    },
    tag: {
      type: String,
      default: '',
    },
    accentColor: {
      type: String,
      default: '#2563EB',
    },
    techStack: {
      type: Array as PropType<string[]>,
      default: () => [],
    },
    actionText: {
      type: String,
      default: '',
    },
  },
  computed: {
    isInternalUrl(): boolean {
      return this.externalUrl.startsWith('/');
    },
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';
@import '../css/design-system.less';

.portal-card {
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border-strong);
  border-bottom: 1px solid var(--color-border-strong);
  padding: var(--space-6);
  transition: background var(--transition-fast);

  &:hover {
    background: var(--color-surface-raised);
  }
}

.card-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}

.card-title {
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.2;
}

.card-description {
  font-size: 1rem;
  line-height: 1.65;
  color: var(--color-text-secondary);
  margin: 0 0 var(--space-4);
  flex: 1;
  text-wrap: pretty;
}

.card-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: var(--space-5);
}

.tech-pill {
  font-family: var(--font-sans);
  font-size: 0.84rem;
  padding: 0.25rem 0.6rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
}

.card-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: auto;
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
}

.card-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  padding: 0.48rem 0.9rem;
  transition: background var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);

  &--primary {
    background: var(--color-cobalt);
    color: var(--color-white);
    border: 1px solid var(--color-cobalt);

    &:hover {
      background: var(--color-cobalt-hover);
      border-color: var(--color-accent);
    }
  }

  &--ghost {
    background: transparent;
    color: var(--color-text-secondary);
    border: 1px solid var(--color-border-strong);

    &:hover {
      color: var(--color-bg);
      background: var(--color-text-primary);
      border-color: var(--color-text-primary);
    }
  }
}
</style>
