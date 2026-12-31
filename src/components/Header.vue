<template>
  <header class="site-header">
    <div class="header-inner container">
      <router-link to="/" class="logo" aria-label="Ulises Alvarenga - home" @click="mobileOpen = false">
        <span class="logo-avatar">
          <img src="/img/1694482121256.jpeg" alt="Ulises Alvarenga" width="28" height="28" />
        </span>
        <span class="logo-name">Ulises Alvarenga</span>
      </router-link>

      <nav class="nav-desktop" aria-label="Primary">
        <router-link to="/#games" class="nav-link">Games</router-link>
        <router-link to="/case-studies/abduct-and-destroy" class="nav-link" active-class="nav-link--active">Case Studies</router-link>
        <router-link to="/#tools" class="nav-link">Tools</router-link>
        <router-link to="/#experience" class="nav-link">Experience</router-link>
        <a
          href="/cv/ulises-alvarenga-unity-vr-xr.pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="nav-link nav-link--cv"
        >
          CV (PDF)
        </a>
        <a
          href="mailto:ulises.j.alvarenga@gmail.com"
          class="nav-link nav-link--cta"
        >
          Contact
        </a>
      </nav>

      <button
        type="button"
        class="nav-toggle-btn"
        :aria-expanded="mobileOpen"
        aria-controls="mobile-navigation"
        aria-label="Toggle navigation"
        @click="mobileOpen = !mobileOpen"
      >
        <span class="hamburger" :class="{ 'hamburger--open': mobileOpen }" aria-hidden="true"></span>
      </button>

      <nav v-show="mobileOpen" id="mobile-navigation" class="nav-mobile" aria-label="Mobile navigation">
        <router-link to="/#games" class="nav-link" @click="mobileOpen = false">Games</router-link>
        <router-link to="/case-studies/abduct-and-destroy" class="nav-link" active-class="nav-link--active" @click="mobileOpen = false">Case Studies</router-link>
        <router-link to="/#tools" class="nav-link" @click="mobileOpen = false">Tools</router-link>
        <router-link to="/#experience" class="nav-link" @click="mobileOpen = false">Experience</router-link>
        <a href="/cv/ulises-alvarenga-unity-vr-xr.pdf" target="_blank" rel="noopener noreferrer" class="nav-link nav-link--cv" @click="mobileOpen = false">Download VR/XR CV (PDF)</a>
        <a href="mailto:ulises.j.alvarenga@gmail.com" class="nav-link nav-link--cta" @click="mobileOpen = false">Contact</a>
      </nav>
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'Header',
  setup() {
    const mobileOpen = ref(false);
    return { mobileOpen };
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';
@import '../css/design-system.less';

.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background: #0E1219;
  border-bottom: 1px solid var(--color-border-strong);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4rem;
  gap: var(--space-4);
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  flex-shrink: 0;
}

.logo-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid var(--color-border-strong);
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.logo-name {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text-primary);
  letter-spacing: -0.01em;
  line-height: 1;
}

.nav-desktop {
  display: none;
  align-items: center;
  gap: 0.25rem;

  @media (min-width: 900px) {
    display: flex;
  }
}

.nav-link {
  display: inline-flex;
  align-items: center;
  padding: 0.42rem 0.7rem;
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  text-decoration: none;
  border: 1px solid transparent;
  transition: color var(--transition-fast), background var(--transition-fast), border-color var(--transition-fast);
  white-space: nowrap;

  &:hover {
    color: var(--color-text-primary);
    background: var(--color-surface);
    border-color: var(--color-border);
  }

  &--active {
    color: var(--color-text-primary);
    background: var(--color-surface-raised);
    border-color: var(--color-cobalt);
  }

  &--cv {
    margin-left: 0.4rem;
    background: var(--color-cobalt);
    color: var(--color-white);
    border-color: var(--color-cobalt);
    font-family: var(--font-display);
    font-weight: 600;

    &:hover {
      background: var(--color-cobalt-hover);
      border-color: var(--color-accent);
      color: var(--color-white);
    }
  }

  &--cta {
    color: var(--color-text-primary);
    border-color: var(--color-border-strong);

    &:hover {
      background: var(--color-text-primary);
      color: var(--color-bg);
      border-color: var(--color-text-primary);
    }
  }
}

.nav-toggle-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  cursor: pointer;
  padding: 0;

  @media (min-width: 900px) {
    display: none;
  }
}

.hamburger {
  position: relative;
  width: 18px;
  height: 2px;
  background: var(--color-text-primary);
  transition: background var(--transition-fast);

  &::before,
  &::after {
    content: '';
    position: absolute;
    left: 0;
    width: 18px;
    height: 2px;
    background: var(--color-text-primary);
    transition: transform var(--transition-fast);
  }

  &::before { top: -5px; }
  &::after { top: 5px; }

  &--open {
    background: transparent;

    &::before { transform: translateY(5px) rotate(45deg); }
    &::after { transform: translateY(-5px) rotate(-45deg); }
  }
}

.nav-mobile {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: var(--space-4);
  background: #0E1219;
  border-bottom: 1px solid var(--color-border-strong);

  .nav-link {
    padding: 0.75rem 0.9rem;
    font-size: 0.875rem;
  }

  .nav-link--cv {
    margin-left: 0;
    margin-top: 0.25rem;
  }

  @media (min-width: 900px) {
    display: none;
  }
}
</style>
