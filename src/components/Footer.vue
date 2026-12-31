<template>
  <footer class="site-footer" :data-build-version="appVersion">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <router-link to="/#home" class="footer-logo">
            <span class="logo-avatar">
              <img src="/img/1694482121256.jpeg" alt="Ulises Alvarenga" width="44" height="44" />
            </span>
            <span class="logo-name">Ulises Alvarenga</span>
          </router-link>
          <p class="footer-bio">
            Unity VR / XR Developer — Meta Quest, Optimization &amp; Shaders.
          </p>
        </div>

        <div class="footer-links">
          <h4 class="footer-heading">Site</h4>
          <ul class="link-list">
            <li><router-link to="/#games">Games</router-link></li>
            <li><router-link to="/case-studies/abduct-and-destroy">Case Studies</router-link></li>
            <li><router-link to="/#tools">Tools</router-link></li>
            <li><router-link to="/#experience">Experience</router-link></li>
            <li><a href="mailto:ulises.j.alvarenga@gmail.com">Contact</a></li>
          </ul>
        </div>

        <div class="footer-social">
          <h4 class="footer-heading">Find me</h4>
          <ul class="social-grid">
            <li>
              <a href="https://www.linkedin.com/in/alvarenga-ulises/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </li>
            <li>
              <a href="https://github.com/Ulysses-Alv" target="_blank" rel="noopener noreferrer">GitHub</a>
            </li>
            <li>
              <a href="mailto:ulises.j.alvarenga@gmail.com">Email</a>
            </li>
            <li>
              <a href="https://vlys.com.ar" target="_blank" rel="noopener noreferrer">Website</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">© 2026 Ulises Alvarenga. All rights reserved. <span class="build-tag">BUILD {{ appVersion }}</span></p>
        <div class="legal-links">
          <router-link to="/#home">Home</router-link>
          <router-link to="/case-studies/abduct-and-destroy">Case Studies</router-link>
          <a href="mailto:ulises.j.alvarenga@gmail.com">Email</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue';

const APP_VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '2.1.2';

export default defineComponent({
  name: 'Footer',
  setup() {
    onMounted(() => {
      console.log(`%c🚀 Build: ${APP_VERSION}`, 'color: #EAB308; font-weight: bold;');
      (window as any).__APP_VERSION__ = APP_VERSION;
    });
    return { appVersion: APP_VERSION };
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';
@import '../css/design-system.less';

.site-footer {
  padding: var(--space-12) 0 var(--space-8);
  background: #0E1219;
  border-top: 1px solid var(--color-border-strong);
}

.footer-grid {
  display: grid;
  gap: var(--space-8);
  margin-bottom: var(--space-10);

  @media (min-width: 768px) {
    grid-template-columns: 1.4fr 1fr 1fr;
    gap: var(--space-10);
  }
}

.footer-logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  text-decoration: none;
  margin-bottom: var(--space-3);
}

.logo-avatar {
  width: 44px;
  height: 44px;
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
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text-primary);
  letter-spacing: -0.01em;
}

.footer-bio {
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-text-secondary);
  margin: 0;
}

.footer-heading {
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-amber);
  margin: 0 0 var(--space-3);
}

.link-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  a {
    font-size: var(--text-sm);
    color: var(--color-text-secondary);
    text-decoration: none;

    &:hover {
      color: var(--color-text-primary);
      text-decoration: underline;
    }
  }
}

.social-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, auto);
  gap: 0.5rem var(--space-6);

  a {
    font-size: var(--text-sm);
    color: var(--color-text-secondary);
    text-decoration: none;

    &:hover {
      color: var(--color-accent);
      text-decoration: underline;
    }
  }
}

.footer-bottom {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-border);

  @media (min-width: 640px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.copyright {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--color-text-muted);
  margin: 0;
}

.build-tag {
  margin-left: var(--space-3);
  color: var(--color-text-secondary);
}

.legal-links {
  display: flex;
  gap: var(--space-4);

  a {
    font-family: var(--font-mono);
    font-size: 0.6875rem;
    color: var(--color-text-secondary);
    text-decoration: none;

    &:hover {
      color: var(--color-text-primary);
    }
  }
}
</style>
