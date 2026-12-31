<template>
  <div
    v-if="isVisible"
    class="loading-screen"
    :class="{ 'loading-screen--fading': isFadingOut }"
    role="status"
    aria-live="polite"
  >
    <div class="loading-spinner" aria-hidden="true" />
    <span class="sr-only">Loading</span>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, onBeforeUnmount } from 'vue';
import { useAppLoading } from '../composables/useAppLoading';

const FADE_OUT_MS = 300;

export default defineComponent({
  name: 'LoadingScreen',
  setup() {
    const {
      isInitialLoading,
      getRandomLoadingDuration,
      finishInitialLoading,
    } = useAppLoading();

    const isVisible = ref(isInitialLoading.value);
    const isFadingOut = ref(false);

    let loadTimer: ReturnType<typeof setTimeout> | null = null;
    let fadeTimer: ReturnType<typeof setTimeout> | null = null;

    onMounted(() => {
      if (!isInitialLoading.value) return;

      loadTimer = setTimeout(() => {
        loadTimer = null;
        isFadingOut.value = true;

        fadeTimer = setTimeout(() => {
          fadeTimer = null;
          isVisible.value = false;
          finishInitialLoading();
        }, FADE_OUT_MS);
      }, getRandomLoadingDuration());
    });

    onBeforeUnmount(() => {
      if (loadTimer !== null) {
        clearTimeout(loadTimer);
        loadTimer = null;
      }
      if (fadeTimer !== null) {
        clearTimeout(fadeTimer);
        fadeTimer = null;
      }
    });

    return {
      isVisible,
      isFadingOut,
    };
  },
});
</script>

<style scoped lang="less">
.loading-screen {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--color-space);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 1;
  transition: opacity 300ms ease-out;

  &--fading {
    opacity: 0;
    pointer-events: none;
  }
}

.loading-spinner {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid var(--color-border-strong);
  border-top-color: var(--color-cobalt-light);
  animation: loadingSpin 800ms linear infinite;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@keyframes loadingSpin {
  to {
    transform: rotate(360deg);
  }
}
</style>
