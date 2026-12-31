import { ref } from 'vue';

export const MIN_LOADING_MS = 1000;
export const MAX_LOADING_MS = 3000;

const prefersReducedMotion =
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

const isInitialLoading = ref(!prefersReducedMotion);
const hasCompletedHomeIntro = ref(prefersReducedMotion);

export function getRandomLoadingDuration(): number {
  return MIN_LOADING_MS + Math.floor(Math.random() * (MAX_LOADING_MS - MIN_LOADING_MS + 1));
}

export function finishInitialLoading(): void {
  isInitialLoading.value = false;
}

export function markHomeIntroCompleted(): void {
  hasCompletedHomeIntro.value = true;
}

export function useAppLoading() {
  return {
    isInitialLoading,
    hasCompletedHomeIntro,
    getRandomLoadingDuration,
    finishInitialLoading,
    markHomeIntroCompleted,
  };
}
