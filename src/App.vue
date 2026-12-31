<template>
  <LoadingScreen />
  <router-view />
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import LoadingScreen from './components/LoadingScreen.vue';

export default defineComponent({
  name: 'App',
  components: {
    LoadingScreen,
  },
});
</script>

<style lang="less">
@import './css/variables.less';
@import './css/design-system.less';

html {
  scroll-behavior: smooth;
  scroll-padding-top: 5rem;
  color-scheme: dark;
}

html, body {
  margin: 0;
  padding: 0;
  background-color: var(--color-space);
  min-height: 100vh;
  overflow-x: clip;
}

#app {
  background-color: transparent;
  color: var(--color-text-primary);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  line-height: var(--leading-normal);
  min-height: 100vh;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
</style>
