<template>
  <article :class="['game-detail', { 'has-role-subtitle': game.roleSubtitle }]">
    <!-- Header: title + status badge + quick store links -->
    <div class="game-header">
      <div class="game-title-group">
        <div class="game-heading-row">
          <h2 class="game-title font-display">{{ game.title }}</h2>
          <a
            v-if="game.status === 'shipped' && primaryStoreLink"
            :href="primaryStoreLink.url"
            target="_blank"
            rel="noopener noreferrer"
            class="status-badge status-shipped status-badge--link"
            :aria-label="`Open ${game.title} on ${primaryStoreLink.label}`"
          >
            {{ statusLabel }}
            <span class="status-arrow" aria-hidden="true">↗</span>
          </a>
          <span v-else :class="['status-badge', `status-${game.status}`]">
            {{ statusLabel }}
          </span>
        </div>
        <p v-if="game.roleSubtitle" class="role-subtitle">{{ game.roleSubtitle }}</p>
      </div>
      <div v-if="hasLinks || game.caseStudyRoute" class="game-quick-actions">
        <router-link
          v-if="game.caseStudyRoute"
          :to="game.caseStudyRoute"
          class="btn-primary btn-case-study"
        >
          Engineering Case Studies <span aria-hidden="true">→</span>
        </router-link>
        <a
          v-for="link in availableLinks"
          :key="`${game.slug}-top-${link.label}`"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-quick-store"
        >
          <span v-if="link.icon" class="link-icon" v-html="link.icon" />
          <span>{{ link.label }}</span>
        </a>
      </div>
    </div>

    <!-- Description -->
    <p class="game-description">
      {{ descriptionText }}
    </p>

    <!-- Project facts -->
    <dl v-if="game.projectFacts?.length" class="project-facts" aria-label="Project facts">
      <div v-for="fact in game.projectFacts" :key="fact.label" class="project-fact">
        <dt>{{ fact.label }}</dt>
        <dd>{{ fact.value }}</dd>
      </div>
    </dl>

    <div class="media-contributions">
      <!-- Media frame -->
      <div class="cover-wrapper header-video-wrapper">
        <video
          v-if="game.headerType === 'local-mp4'"
          :src="game.headerSrc"
          controls
          autoplay
          loop
          muted
          playsinline
          class="header-video"
        />
        <div
          v-else-if="game.headerType === 'youtube' || game.headerType === 'vimeo'"
          class="video-container"
        >
          <iframe
            :src="embedUrl"
            :title="`${game.title} gameplay video`"
            frameborder="0"
            allowfullscreen
            class="header-iframe"
          />
        </div>
        <img
          v-else
          :src="coverImageSrc"
          :alt="game.title"
          class="cover-image"
          @error="onCoverError"
        />
      </div>

      <!-- Key Contributions — open 1px-ruled specification list -->
      <section v-if="hasKeyContributions" class="detail-section contributions-section">
        <div class="spec-list-head">
          <h3 class="contributions-header">Key contributions</h3>
        </div>
        <ul class="contributions-list">
          <li
            v-for="(item, index) in game.keyContributions"
            :key="`${game.slug}-contrib-${index}`"
            class="contrib-item"
          >
            <span class="contrib-marker" aria-hidden="true" />
            <span class="contrib-text" v-html="formatContribution(item)"></span>
          </li>
        </ul>
      </section>
    </div>

    <!-- Technical Deep Dive (Expandable) -->
    <section v-if="hasDeepDive" class="detail-section deep-dive-section">
      <details class="deep-dive-details">
        <summary class="deep-dive-summary">
          <span class="summary-left">
            <span>Technical deep dive &amp; architecture</span>
          </span>
          <span class="summary-badge">Expand ▾</span>
        </summary>
        <div class="deep-dive-body">
          <p v-if="game.deepDive?.summary" class="deep-dive-intro">
            {{ game.deepDive.summary }}
          </p>
          <div class="deep-dive-grid">
            <div
              v-for="(section, idx) in game.deepDive?.sections"
              :key="`${game.slug}-section-${idx}`"
              :class="['deep-dive-card', { 'deep-dive-card--emphasized': section.emphasized }]"
            >
              <h4 class="card-heading">{{ section.heading }}</h4>
              <ul class="card-list">
                <li v-for="(detail, dIdx) in section.details" :key="dIdx">
                  {{ detail }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </details>
    </section>

    <!-- Tech Stack -->
    <section v-if="hasTechInfo" class="detail-section tech-info-section">
      <h3 class="section-subhead">Tech stack</h3>
      <div class="tech-pills-row">
        <span v-for="(info, index) in game.techInfo" :key="`${game.slug}-tech-${index}`" class="tech-stack-pill">
          {{ info }}
        </span>
      </div>
    </section>

    <!-- Trailer -->
    <section v-if="hasTrailer" class="detail-section trailer-section">
      <h3 class="section-subhead">Trailer</h3>
      <a
        :href="game.trailerUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="trailer-link"
      >
        <img
          :src="trailerThumbnailSrc"
          :alt="`${game.title} trailer thumbnail`"
          class="trailer-thumbnail"
        />
        <span class="trailer-play" aria-hidden="true">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </a>
    </section>

    <!-- Screenshots -->
    <section v-if="hasScreenshots" class="detail-section screenshots-section">
      <h3 class="section-subhead">Screenshots</h3>
      <div class="screenshots-grid">
        <button
          v-for="(screenshot, index) in game.screenshots"
          :key="`${game.slug}-screenshot-${index}`"
          type="button"
          class="screenshot-thumb"
          @click="openLightbox(screenshot)"
        >
          <img :src="screenshot" :alt="`${game.title} screenshot ${index + 1}`" />
        </button>
      </div>
    </section>

    <!-- Lightbox -->
    <Transition name="fade">
      <div
        v-if="lightboxImage"
        class="lightbox-overlay"
        role="dialog"
        aria-modal="true"
        :aria-label="`${game.title} screenshot preview`"
        @click="closeLightbox"
      >
        <button
          ref="lightboxCloseBtn"
          type="button"
          class="lightbox-close"
          aria-label="Close screenshot preview"
          @click.stop="closeLightbox"
        >
          Close (Esc)
        </button>
        <img :src="lightboxImage" :alt="`${game.title} screenshot preview`" class="lightbox-image" @click.stop />
      </div>
    </Transition>
  </article>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { GameData } from '@/data/GameData';

interface StoreLink {
  label: string;
  url: string;
  icon?: string;
}

export default defineComponent({
  name: 'GameDetail',
  props: {
    game: {
      type: Object as PropType<GameData>,
      required: true,
    },
  },
  data() {
    return {
      coverFallbackActive: false,
      lightboxImage: null as string | null,
    };
  },
  computed: {
    coverImageSrc(): string {
      if (!this.game.coverImage || this.coverFallbackActive) {
        return 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="100%25" height="100%25" fill="%23151922"/><text x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%238E99AC" font-family="monospace" font-size="18">NO COVER IMAGE</text></svg>';
      }
      return this.game.coverImage;
    },
    embedUrl(): string {
      if (this.game.headerType === 'youtube' && this.game.videoId) {
        return `https://www.youtube.com/embed/${this.game.videoId}`;
      }
      if (this.game.headerType === 'vimeo' && this.game.videoId) {
        return `https://player.vimeo.com/video/${this.game.videoId}`;
      }
      return '';
    },
    trailerThumbnailSrc(): string {
      return this.game.trailerThumbnail || this.game.coverImage || '';
    },
    hasTrailer(): boolean {
      return Boolean(this.game.trailerUrl);
    },
    hasScreenshots(): boolean {
      return Array.isArray(this.game.screenshots) && this.game.screenshots.length > 0;
    },
    hasLinks(): boolean {
      return this.availableLinks.length > 0;
    },
    primaryStoreLink(): StoreLink | null {
      return this.availableLinks[0] || null;
    },
    hasKeyContributions(): boolean {
      return Array.isArray(this.game.keyContributions) && this.game.keyContributions.length > 0;
    },
    hasDeepDive(): boolean {
      return Boolean(this.game.deepDive && this.game.deepDive.sections && this.game.deepDive.sections.length > 0);
    },
    hasTechInfo(): boolean {
      return Array.isArray(this.game.techInfo) && this.game.techInfo.length > 0;
    },
    descriptionText(): string {
      return this.game.longDescription || this.game.shortDescription || '';
    },
    statusLabel(): string {
      const labels: Record<string, string> = {
        shipped: 'Shipped',
        ongoing: 'Ongoing',
        'in-development': 'In dev',
        planned: 'Planned',
      };
      return labels[this.game.status] || this.game.status;
    },
    availableLinks(): StoreLink[] {
      const links: StoreLink[] = [];
      const icons: Record<string, string> = {
        Steam: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.178 2c-4.887 0-8.9 3.535-9.678 8.179L.113 12.197A2.27 2.27 0 0 0 0 13.083v.003a2.27 2.27 0 0 0 2.27 2.27h.002l2.563-.013c.596.86 1.58 1.422 2.69 1.422 1.84 0 3.333-1.494 3.333-3.333 0-.357-.06-.699-.166-1.021l4.667-3.5c.66.433 1.45.688 2.3.688 2.3 0 4.167-1.867 4.167-4.167S19.151 2 16.851 2h-4.673zM7.525 14.548c-1.105 0-2.008-.895-2.021-1.998a2.013 2.013 0 0 1 2.021-2.019 2.014 2.014 0 0 1 2.021 2.019 2.013 2.013 0 0 1-2.021 1.998zm9.326-7.214c-1.61 0-2.917 1.307-2.917 2.917s1.307 2.917 2.917 2.917 2.917-1.307 2.917-2.917-1.307-2.917-2.917-2.917z"/></svg>',
        'itch.io': '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.129 1.338c-1.047.522-2.287 1.975-2.287 2.76 0 .4.151.472.9.472 1.258 0 1.615-.34 2.112-1.905.348-1.135.149-1.666-.725-1.327zm16.595 1.264c-.786 0-.972.125-1.35.972-.447 1.019-.447 1.574.003 1.574.626 0 1.75-.97 1.75-1.59 0-.43-.142-.956-.403-.956zm-2.812 2.702c-2.293.086-3.166.215-5.136.774-2.252.639-2.544.696-3.364.696-1.176 0-1.49-.202-1.49-.972 0-.528.165-.761.761-1.019.468-.196.529-.287.316-.49-.33-.315-1.502-.274-2.034.073-.782.512-.928 1.544-.34 2.322.34.456 1.135.835 1.865.835.39 0 .945-.111 1.235-.247.29-.135.92-.317 1.4-.404.48-.086 1.225-.272 1.655-.412.431-.141 1.25-.347 1.82-.458 1.235-.246 3.29-.156 4.235.186.435.151 1.03.274 1.322.274.674 0 1.565-.536 1.8-1.078.196-.454.147-.604-.317-.915-.61-.414-1.65-.578-2.728-.464zM4.27 9.354c-.46.131-.878.478-1.09.91-.24.49-.205 1.086.093 1.53.357.532.95.82 1.655.797.66-.022 1.22-.356 1.55-.93.29-.506.29-1.154.002-1.665-.345-.608-1.052-.91-1.877-.778-.128.022-.257.048-.333.066v.07zm16.102.108c-.54.14-1.05.54-1.268 1.002-.306.642-.143 1.405.388 1.86.53.454 1.36.59 2.014.324.63-.256 1.026-.848 1.026-1.52 0-.665-.39-1.247-.998-1.504-.34-.144-.762-.24-.944-.214l-.218.052zm-11.832.722c-.085.01-.173.03-.255.06-.37.14-.595.503-.595.915 0 .61.493 1.097 1.102 1.097.61 0 1.102-.488 1.102-1.097 0-.525-.38-.966-.894-1.063-.15-.03-.302-.04-.46-.012zm6.29 0c-.49.087-.847.512-.847 1.013 0 .566.46 1.024 1.028 1.024.567 0 1.027-.458 1.027-1.024 0-.5-.358-.926-.847-1.013-.12-.022-.24-.022-.36 0z"/></svg>',
        'Meta Quest': '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8z"/></svg>',
        'Google Play': '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893 2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198 2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658 16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>',
        'Press Kit': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
      };

      if (this.game.steamLink) links.push({ label: 'Steam', url: this.game.steamLink, icon: icons.Steam });
      if (this.game.itchIoLink) links.push({ label: 'itch.io', url: this.game.itchIoLink, icon: icons['itch.io'] });
      if (this.game.metaQuestLink) links.push({ label: 'Meta Quest', url: this.game.metaQuestLink, icon: icons['Meta Quest'] });
      if (this.game.playStoreLink) links.push({ label: 'Google Play', url: this.game.playStoreLink, icon: icons['Google Play'] });
      if (this.game.pressKitLink) links.push({ label: 'Press Kit', url: this.game.pressKitLink, icon: icons['Press Kit'] });
      return links;
    },
  },
  mounted() {
    window.addEventListener('keydown', this.onKeyDown);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKeyDown);
  },
  methods: {
    onKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape' && this.lightboxImage) {
        this.closeLightbox();
      }
    },
    formatContribution(text: string): string {
      const separatorIndex = text.indexOf(': ');
      if (separatorIndex !== -1) {
        const title = text.slice(0, separatorIndex);
        const desc = text.slice(separatorIndex + 2);
        return `<strong class="contrib-keyword">${title}:</strong> ${desc}`;
      }
      return text;
    },
    onCoverError(): void {
      this.coverFallbackActive = true;
    },
    openLightbox(image: string): void {
      this.lightboxImage = image;
      this.$nextTick(() => {
        (this.$refs.lightboxCloseBtn as HTMLButtonElement | undefined)?.focus();
      });
    },
    closeLightbox(): void {
      this.lightboxImage = null;
    },
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';
@import '../css/design-system.less';

.game-detail {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.game-header {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding-bottom: var(--space-5);
  border-bottom: 1px solid var(--color-border);

  @media (min-width: 900px) {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
}

.game-heading-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.game-title {
  margin: 0;
  font-size: clamp(1.85rem, 3vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
  line-height: 1.1;
}

.role-subtitle {
  margin: var(--space-2) 0 0;
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.45;
  color: var(--color-text-secondary);
}

.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.65rem;
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 600;
  border: 1px solid var(--color-border-strong);
  color: var(--color-text-secondary);
  background: var(--color-surface);
}

.status-ongoing {
  background: var(--color-amber);
  color: var(--color-amber-ink);
  border-color: var(--color-amber);
}

.status-shipped {
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  border-color: var(--color-cobalt);
}

.status-badge--link {
  gap: 0.35rem;
  text-decoration: none;
  cursor: pointer;
  transition: background var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);

  &:hover {
    background: var(--color-cobalt);
    color: var(--color-white);
    border-color: var(--color-cobalt);
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }
}

.status-arrow {
  font-size: 0.85em;
  line-height: 1;
}

.game-quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  flex-shrink: 0;
}

.btn-quick-store {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.65rem 1.05rem;
  background: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-strong);
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: background var(--transition-fast), color var(--transition-fast);

  &:hover {
    background: var(--color-text-primary);
    color: var(--color-bg);
  }
}

.game-description {
  margin: 0;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--color-text-secondary);
  max-width: 62ch;
  text-wrap: pretty;
}

.project-facts {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  border-top: 1px solid var(--color-border-strong);
  border-left: 1px solid var(--color-border-strong);
  background: var(--color-surface);
}

.project-fact {
  padding: 0.9rem 1.1rem;
  border-right: 1px solid var(--color-border-strong);
  border-bottom: 1px solid var(--color-border-strong);

  dt {
    font-family: var(--font-sans);
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--color-text-muted);
    margin-bottom: 0.3rem;
  }

  dd {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-text-primary);
  }
}

.media-contributions {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-10);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    align-items: start;
  }
}

.cover-wrapper {
  width: 100%;
  border: 1px solid var(--color-border-strong);
  background: #07090D;
  overflow: hidden;
}

.cover-image,
.header-video {
  width: 100%;
  max-height: 460px;
  object-fit: cover;
  display: block;
}

.header-video {
  object-fit: contain;
  background: #07090D;
}

.video-container {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #07090D;
}

.header-iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

// === Open 1px-Ruled Key Contributions List ===
.contributions-section {
  min-width: 0;
}

.spec-list-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-bottom: 0.6rem;
  border-bottom: 1px solid var(--color-border-strong);
}

.contributions-header {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.contributions-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.contrib-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.95rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 1rem;
  line-height: 1.65;
  color: var(--color-text-secondary);
  text-wrap: pretty;
}

.contrib-marker {
  width: 6px;
  height: 6px;
  flex-shrink: 0;
  margin-top: 0.62rem;
  background: var(--color-accent);
}

.contrib-text :deep(.contrib-keyword) {
  color: var(--color-text-primary);
  font-weight: 600;
}

// === Deep Dive Accordion ===
.deep-dive-details {
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
}

.deep-dive-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: 1rem 1.15rem;
  cursor: pointer;
  list-style: none;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text-primary);
  background: #0F131B;

  &::-webkit-details-marker {
    display: none;
  }

  &:hover {
    background: var(--color-surface-raised);
  }
}

.summary-badge {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--color-accent);
}

.deep-dive-body {
  padding: var(--space-6);
  border-top: 1px solid var(--color-border);
}

.deep-dive-intro {
  margin: 0 0 var(--space-5);
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  line-height: 1.65;
  max-width: 68ch;
}

.deep-dive-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  border-top: 1px solid var(--color-border);
  border-left: 1px solid var(--color-border);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.deep-dive-card {
  padding: var(--space-5);
  background: var(--color-bg);
  border-right: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);

  &--emphasized {
    background: rgba(37, 99, 235, 0.06);
  }
}

.card-heading {
  margin: 0 0 var(--space-2-5);
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-accent);
}

.card-list {
  margin: 0;
  padding-left: var(--space-4);
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--color-text-secondary);

  li {
    margin-bottom: 0.45rem;
  }
}

// === Sub-sections ===
.section-subhead {
  margin: 0 0 var(--space-3);
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-text-muted);
}

.tech-pills-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.tech-stack-pill {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  padding: 0.35rem 0.75rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  color: var(--color-text-primary);
}

.trailer-link {
  position: relative;
  display: block;
  max-width: 560px;
  border: 1px solid var(--color-border-strong);
  overflow: hidden;

  .trailer-thumbnail {
    display: block;
    width: 100%;
  }

  .trailer-play {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(7, 9, 13, 0.45);
    color: var(--color-white);
  }
}

.screenshots-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: var(--space-3);
}

.screenshot-thumb {
  appearance: none;
  padding: 0;
  border: 1px solid var(--color-border-strong);
  background: #07090D;
  cursor: pointer;
  overflow: hidden;
  transition: border-color var(--transition-fast);

  img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }

  &:hover {
    border-color: var(--color-amber);
  }
}

// === Lightbox ===
.lightbox-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  background: rgba(7, 9, 13, 0.94);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-6);
  gap: var(--space-4);
}

.lightbox-close {
  align-self: flex-end;
  padding: 0.45rem 0.85rem;
  background: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-strong);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: var(--color-amber);
    color: var(--color-amber-ink);
    border-color: var(--color-amber);
  }
}

.lightbox-image {
  max-width: 100%;
  max-height: 82vh;
  border: 1px solid var(--color-border-strong);
  object-fit: contain;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 160ms ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
