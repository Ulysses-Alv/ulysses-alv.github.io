<template>
  <div class="game-switcher">
    <nav class="tab-bar" aria-label="Game tabs">
      <button
        v-for="game in gamesData"
        :key="game.slug"
        type="button"
        :class="['tab-button', { 'tab-button--active': game.slug === currentSlug }]"
        :aria-pressed="game.slug === currentSlug"
        @click="selectGame(game.slug)"
      >
        {{ game.title }}
      </button>
    </nav>

    <GameDetail v-if="activeGame" :game="activeGame" class="game-detail-wrapper" />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { gamesData, type GameData } from '@/data/GameData';
import GameDetail from './GameDetail.vue';

export default defineComponent({
  name: 'GameSwitcher',
  components: {
    GameDetail,
  },
  data() {
    return {
      gamesData,
      currentSlug: '',
    };
  },
  computed: {
    activeGame(): GameData | undefined {
      return this.gamesData.find((game) => game.slug === this.currentSlug);
    },
  },
  mounted() {
    this.syncSlugFromHash();
    window.addEventListener('hashchange', this.onHashChange);
  },
  beforeUnmount() {
    window.removeEventListener('hashchange', this.onHashChange);
  },
  methods: {
    onHashChange(): void {
      this.syncSlugFromHash();
    },
    syncSlugFromHash(): void {
      const hash = window.location.hash.slice(1);
      const match = this.gamesData.find((game) => game.slug === hash);
      this.currentSlug = match ? match.slug : this.gamesData[0]?.slug || '';
    },
    selectGame(slug: string): void {
      if (typeof window !== 'undefined' && window.history.replaceState) {
        window.history.replaceState(null, '', `#${slug}`);
      } else {
        window.location.hash = `#${slug}`;
      }
      this.currentSlug = slug;
    },
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';
@import '../css/design-system.less';

.game-switcher {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.tab-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
  border: 1px solid var(--color-border-strong);
  background: #0F131B;
  width: 100%;
}

.tab-button {
  appearance: none;
  display: inline-flex;
  align-items: center;
  padding: 0.8rem 1.3rem;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  border: none;
  border-right: 1px solid var(--color-border);
  cursor: pointer;
  transition: color var(--transition-fast), background var(--transition-fast);

  &:hover {
    color: var(--color-text-primary);
    background: var(--color-surface-raised);
  }

  &:focus-visible {
    outline: 2px solid var(--color-amber);
    outline-offset: -2px;
  }
}

.tab-button--active {
  color: var(--color-white);
  background: var(--color-cobalt);

  &:hover {
    background: var(--color-cobalt-hover);
  }
}

.game-detail-wrapper {
  width: 100%;
}
</style>
