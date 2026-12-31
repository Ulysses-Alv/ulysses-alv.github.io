<template>
  <div class="layout-home" :class="{ 'is-space-open': isMinigameActive }">
    <SpaceBackground
      v-if="isDesktop"
      :active="isMinigameActive"
      :disabled="isInitialLoading"
      @activate="startMinigame"
      @exit="exitMinigame"
    />

    <div class="binder-stage">
      <div
        class="binder-window"
        :class="{ 'binder-window--closed': !isBinderOpen }"
      >
        <aside class="binder-spine" aria-label="Section tabs">
          <div class="binder-spine-inner">
            <a href="#home" class="binder-tab binder-tab--cobalt">Index</a>
            <a href="#games" class="binder-tab binder-tab--cobalt">Games</a>
            <router-link to="/case-studies/abduct-and-destroy" class="binder-tab binder-tab--cobalt">Cases</router-link>
            <a href="#tools" class="binder-tab binder-tab--cobalt">Tools</a>
            <a href="#experience" class="binder-tab binder-tab--amber">Exp</a>
            <a
              href="/cv/ulises-alvarenga-unity-vr-xr.pdf"
              target="_blank"
              rel="noopener noreferrer"
              class="binder-tab binder-tab--amber"
            >CV</a>
          </div>
        </aside>

        <div class="binder-sheet">
          <Header />

          <main class="main-content">
            <Hero />
            <GamesView />
            <ToolsSection />
            <Resume />
          </main>

          <Footer />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch, onMounted, onBeforeUnmount } from 'vue';
import SpaceBackground from '../components/SpaceBackground.vue';
import Header from '../components/Header.vue';
import Hero from '../components/Hero.vue';
import GamesView from '../views/GamesView.vue';
import ToolsSection from '../components/ToolsSection.vue';
import Resume from '../views/Resume.vue';
import Footer from '../components/Footer.vue';
import { useAppLoading } from '../composables/useAppLoading';

const INTRO_DELAY_MS = 1500;

export default defineComponent({
  name: 'HomeLayout',
  components: {
    SpaceBackground,
    Header,
    Hero,
    GamesView,
    ToolsSection,
    Resume,
    Footer,
  },
  setup() {
    const {
      isInitialLoading,
      hasCompletedHomeIntro,
      markHomeIntroCompleted,
    } = useAppLoading();

    const isDesktop = ref(
      typeof window !== 'undefined'
        ? window.matchMedia('(pointer: fine)').matches
        : false,
    );
    const prefersReduced =
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;

    const shouldPlayIntro = isDesktop.value && !prefersReduced && !hasCompletedHomeIntro.value;
    const isBinderOpen = ref(!shouldPlayIntro);
    const isMinigameActive = ref(false);

    let introTimer: ReturnType<typeof setTimeout> | null = null;
    let mediaQuery: MediaQueryList | null = null;
    let stopLoadingWatch: (() => void) | null = null;

    const clearIntroTimer = () => {
      if (introTimer !== null) {
        clearTimeout(introTimer);
        introTimer = null;
      }
    };

    const startMinigame = () => {
      if (isInitialLoading.value) return;
      clearIntroTimer();
      markHomeIntroCompleted();
      isMinigameActive.value = true;
      isBinderOpen.value = false;
    };

    const exitMinigame = () => {
      isMinigameActive.value = false;
      isBinderOpen.value = true;
    };

    const onMediaChange = (event: MediaQueryListEvent) => {
      isDesktop.value = event.matches;
      if (!event.matches) {
        clearIntroTimer();
        markHomeIntroCompleted();
        isMinigameActive.value = false;
        isBinderOpen.value = true;
      }
    };

    onMounted(() => {
      if (typeof window === 'undefined') return;
      mediaQuery = window.matchMedia('(pointer: fine)');
      isDesktop.value = mediaQuery.matches;
      mediaQuery.addEventListener('change', onMediaChange);

      stopLoadingWatch = watch(
        isInitialLoading,
        (loading) => {
          if (
            !loading &&
            shouldPlayIntro &&
            !hasCompletedHomeIntro.value &&
            !isMinigameActive.value &&
            introTimer === null
          ) {
            introTimer = setTimeout(() => {
              introTimer = null;
              if (!isMinigameActive.value) {
                markHomeIntroCompleted();
                isBinderOpen.value = true;
              }
            }, INTRO_DELAY_MS);
          }
        },
        { immediate: true },
      );
    });

    onBeforeUnmount(() => {
      clearIntroTimer();
      stopLoadingWatch?.();
      stopLoadingWatch = null;
      mediaQuery?.removeEventListener('change', onMediaChange);
    });

    return {
      isDesktop,
      isInitialLoading,
      isBinderOpen,
      isMinigameActive,
      startMinigame,
      exitMinigame,
    };
  },
});
</script>

<style lang="less">
@import '../css/variables.less';
@import '../css/design-system.less';

.layout-home {
  position: relative;
  min-height: 100vh;
  overflow-x: clip;
}

.binder-stage {
  position: relative;
  z-index: 2;
  min-height: 100vh;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 20px 0 20px clamp(192px, 15vw, 228px);

  @media (max-width: 1279px) {
    padding: 16px 0 16px 56px;
  }

  @media (max-width: 1023px) {
    padding: 0;
  }
}

.binder-window {
  position: relative;
  flex: 1;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin-left: auto;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
  border-top: 1px solid var(--color-border-strong);
  border-bottom: 1px solid var(--color-border-strong);
  border-left: 1px solid var(--color-border-strong);
  transform: translateX(0);
  transition: transform 720ms var(--ease-binder);

  &--closed {
    transform: translateX(calc(100% + 64px));
    pointer-events: none;
  }

  @media (max-width: 1023px) {
    border: none;
    transform: none;
    transition: none;
  }
}

.binder-sheet {
  flex: 1;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
}

.binder-spine {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -48px;
  width: 48px;
  z-index: 120;
  pointer-events: none;

  @media (max-width: 1023px) {
    display: none;
  }
}

.binder-spine-inner {
  position: sticky;
  top: 50vh;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  pointer-events: auto;
}

.binder-tab {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  min-height: 76px;
  padding: 0.95rem 0.35rem;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none;
  border: 1px solid var(--color-border-strong);
  border-left: none;
  cursor: pointer;
  transition: width var(--transition-fast), background var(--transition-fast);

  &--cobalt {
    background: var(--color-cobalt);
    color: var(--color-white);
    border-color: #3B82F6;

    &:hover {
      background: var(--color-cobalt-hover);
      width: 56px;
    }
  }

  &--amber {
    background: var(--color-amber);
    color: var(--color-amber-ink);
    border-color: var(--color-amber);

    &:hover {
      opacity: 0.92;
      width: 56px;
    }
  }
}

.main-content {
  flex: 1;
}

@media (prefers-reduced-motion: reduce) {
  .binder-window {
    transition: none;
  }
  .binder-tab {
    transition: none;
  }
}
</style>
