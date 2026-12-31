<template>
  <div class="layout-case-studies">
    <SpaceBackground
      v-if="isDesktop"
      :active="isMinigameActive"
      @activate="startMinigame"
      @exit="exitMinigame"
    />

    <div class="binder-stage">
      <div class="binder-window" :class="{ 'binder-window--closed': !isBinderOpen }">
        <aside class="binder-spine" aria-label="Case study binder tabs">
          <div class="binder-spine-inner">
            <router-link to="/" class="binder-tab binder-tab--amber">Index</router-link>
            <button
              v-for="(study, idx) in caseStudies"
              :key="`spine-${study.id}`"
              type="button"
              class="binder-tab binder-tab--cobalt"
              :class="{ 'binder-tab--active': activeStudyId === study.id }"
              @click="openAndScrollTo(study.id)"
            >
              CS {{ idx + 1 }}
            </button>
          </div>
        </aside>

        <div class="binder-sheet">
          <Header />

          <main class="cs-main">
            <!-- Hero Band -->
            <section class="cs-hero">
              <div class="container">
                <router-link to="/" class="back-link">
                  <span aria-hidden="true">←</span>
                  <span>Back to portfolio</span>
                </router-link>

                <div class="hero-body">
                  <h1 class="cs-title font-display">{{ projectMeta.title }} — Engineering Case Studies</h1>
                  <p class="cs-role">{{ projectMeta.roleBadge }}</p>
                  <p class="cs-headline">{{ projectMeta.headline }}</p>
                  <p class="cs-summary">{{ projectMeta.heroSummary }}</p>

                  <dl class="meta-strip" aria-label="Project metadata">
                    <div class="meta-item">
                      <dt>Studio</dt>
                      <dd>{{ projectMeta.studio }}</dd>
                    </div>
                    <div class="meta-item">
                      <dt>Platform</dt>
                      <dd>{{ projectMeta.platform }}</dd>
                    </div>
                    <div class="meta-item">
                      <dt>Engine &amp; Pipeline</dt>
                      <dd>{{ projectMeta.engine }}</dd>
                    </div>
                    <div class="meta-item">
                      <dt>Production Window</dt>
                      <dd>{{ projectMeta.timeline }}</dd>
                    </div>
                  </dl>

                  <div class="hero-actions">
                    <a href="#deep-dives" class="btn-primary">
                      Technical deep dives <span aria-hidden="true">↓</span>
                    </a>
                    <a
                      :href="projectMeta.storeUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="btn-secondary"
                    >
                      Meta Quest Store ↗
                    </a>
                    <a
                      href="/cv/ulises-alvarenga-unity-vr-xr.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="btn-amber"
                    >
                      Download CV (PDF)
                    </a>
                  </div>
                </div>

                <KpiStrip :items="headlineKpis" class="hero-kpis" />
              </div>
            </section>

            <!-- Before / After Video Slot + Quest 2 Telemetry -->
            <section id="optimization-proof" class="cs-band">
              <div class="container">
                <VideoComparisonSlot :quest2-rows="quest2Metrics" />
              </div>
            </section>

            <!-- Sticky Case Study Navigation -->
            <nav class="cs-sticky-nav" aria-label="Case study sections">
              <div class="container cs-nav-inner">
                <a
                  v-for="study in caseStudies"
                  :key="`nav-${study.id}`"
                  :href="`#${study.id}`"
                  :class="['cs-nav-link', { 'cs-nav-link--active': activeStudyId === study.id }]"
                  @click.prevent="openAndScrollTo(study.id)"
                >
                  {{ study.shortTitle }}
                </a>
              </div>
            </nav>

            <!-- Case Study Deep Dives (Single-Open Accordion) -->
            <section id="deep-dives" class="container cs-studies-container" aria-labelledby="deep-dives-heading">
              <div class="deep-dives-bar">
                <h2 id="deep-dives-heading" class="deep-dives-heading font-display">Technical deep dives</h2>
                <p class="deep-dives-copy">
                  Select any breakdown to inspect architecture diagrams, trade-offs, and verbatim code.
                </p>
              </div>

              <div class="accordion-list">
                <article
                  v-for="study in caseStudies"
                  :id="study.id"
                  :key="study.id"
                  class="study-article"
                  :class="{ 'study-article--open': isExpanded(study.id) }"
                >
                  <button
                    type="button"
                    class="study-trigger"
                    :aria-expanded="isExpanded(study.id)"
                    :aria-controls="`body-${study.id}`"
                    @click="toggleStudy(study.id)"
                  >
                    <div class="study-trigger-main">
                      <div class="study-title-row">
                        <h3 class="study-title font-display">{{ study.title }}</h3>
                        <span class="study-category">{{ study.category }}</span>
                      </div>
                      <p class="study-tldr">{{ study.tldrLine }}</p>
                    </div>
                    <div class="study-trigger-meta">
                      <span class="study-metric">{{ study.tldrMetric }}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        :class="['expand-chevron', { 'expand-chevron--open': isExpanded(study.id) }]"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </button>

                  <div
                    v-if="isExpanded(study.id)"
                    :id="`body-${study.id}`"
                    class="study-body"
                  >
                    <section class="study-section">
                      <h4 class="study-subheading">Problem &amp; constraints</h4>
                      <p class="study-prose">{{ study.problem }}</p>
                      <div v-if="study.referenceLinks && study.referenceLinks.length" class="study-ref-links">
                        <a
                          v-for="link in study.referenceLinks"
                          :key="link.url"
                          :href="link.url"
                          target="_blank"
                          rel="noopener noreferrer"
                          :class="['study-ref-link', { 'study-ref-link--primary': link.primary }]"
                        >
                          {{ link.label }}
                        </a>
                      </div>
                    </section>

                    <div v-if="study.diagramId" class="study-media">
                      <ArchitectureDiagram
                        :diagram-id="study.diagramId"
                        :caption="study.diagramCaption"
                      />
                    </div>

                    <section class="study-section">
                      <h4 class="study-subheading">Technical implementation</h4>
                      <div class="impl-blocks">
                        <div v-for="block in study.implementation" :key="block.heading" class="impl-block">
                          <h5 class="impl-heading">{{ block.heading }}</h5>
                          <ul class="impl-list">
                            <li v-for="(bullet, bIdx) in block.bullets" :key="bIdx">{{ bullet }}</li>
                          </ul>
                        </div>
                      </div>
                    </section>

                    <section v-if="study.highlights && study.highlights.length" class="study-section">
                      <h4 class="study-subheading">{{ study.highlightsTitle || 'Additional highlights' }}</h4>
                      <dl class="highlights-list">
                        <div v-for="item in study.highlights" :key="item.name" class="highlight-row">
                          <dt class="highlight-name font-display">{{ item.name }}</dt>
                          <dd>{{ item.summary }}</dd>
                        </div>
                      </dl>
                    </section>

                    <section v-if="study.mediaGallery && study.mediaGallery.length" class="study-section">
                      <h4 class="study-subheading">{{ study.mediaGalleryTitle || 'Visual showcase' }}</h4>
                      <div class="shader-gallery-list">
                        <div
                          v-for="group in study.mediaGallery"
                          :key="group.shaderName"
                          class="shader-gallery-group"
                        >
                          <div class="shader-group-head">
                            <h5 class="shader-group-title font-display">{{ group.shaderName }}</h5>
                            <span class="shader-group-sub">{{ group.subtitle }}</span>
                          </div>
                          <div
                            :class="['shader-slot-grid', { 'shader-slot-grid--single': group.slots.length === 1 }]"
                          >
                            <figure
                              v-for="(slot, sIdx) in group.slots"
                              :key="`${group.shaderName}-${sIdx}`"
                              class="shader-slot"
                            >
                              <img
                                v-if="slot.src"
                                :src="slot.src"
                                :alt="slot.caption"
                                class="shader-slot-img"
                              />
                              <div v-else class="shader-slot-placeholder" aria-label="Media placeholder">
                                <svg
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  stroke-width="1.5"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                  aria-hidden="true"
                                >
                                  <rect x="3" y="3" width="18" height="18" rx="0" />
                                  <circle cx="8.5" cy="8.5" r="1.5" />
                                  <polyline points="21 15 16 10 5 21" />
                                </svg>
                                <span class="shader-slot-format">{{ slot.formatHint || 'Image / GIF' }}</span>
                                <span class="shader-slot-label">{{ slot.caption }}</span>
                              </div>
                              <figcaption v-if="slot.src" class="shader-slot-caption">{{ slot.caption }}</figcaption>
                            </figure>
                          </div>
                        </div>
                      </div>
                    </section>

                    <div v-if="study.tables && study.tables.length" class="study-tables">
                      <section v-for="table in study.tables" :key="table.title" class="table-block">
                        <h4 class="table-title">{{ table.title }}</h4>
                        <div class="table-scroll">
                          <table class="data-table">
                            <thead>
                              <tr>
                                <th v-for="col in table.columns" :key="col" scope="col">{{ col }}</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr v-for="(row, rIdx) in table.rows" :key="rIdx">
                                <td v-for="(cell, cIdx) in row" :key="cIdx">{{ cell }}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </section>
                    </div>

                    <details v-if="study.codeSnippets && study.codeSnippets.length" class="code-disclosure">
                      <summary class="code-disclosure-summary">
                        <span>
                          View verbatim code ({{ study.codeSnippets.length }}
                          {{ study.codeSnippets.length === 1 ? 'snippet' : 'snippets' }})
                        </span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          class="code-disclosure-chevron"
                          aria-hidden="true"
                        >
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </summary>
                      <div class="study-snippets">
                        <CodeSnippetCard
                          v-for="snippet in study.codeSnippets"
                          :key="snippet.title"
                          :title="snippet.title"
                          :subsystem="snippet.subsystem"
                          :language="snippet.language"
                          :note="snippet.note"
                          :code="snippet.code"
                        />
                      </div>
                    </details>

                    <section v-if="study.tradeoffs && study.tradeoffs.length" class="tradeoffs-box">
                      <h4 class="tradeoffs-title">Engineering trade-offs &amp; notes</h4>
                      <ul class="tradeoffs-list">
                        <li v-for="(item, tIdx) in study.tradeoffs" :key="tIdx">{{ item }}</li>
                      </ul>
                    </section>
                  </div>
                </article>
              </div>
            </section>

            <!-- Ownership & Stack Footer -->
            <section class="cs-band cs-ownership-band">
              <div class="container">
                <OwnershipBreakdown
                  :metrics="ownershipMetrics"
                  :stack="projectMeta.stack"
                  :timeline="projectMeta.timeline"
                />

                <div class="cs-cta-footer">
                  <div>
                    <h2 class="cta-footer-title font-display">Interested in standalone VR optimization or Unity architecture?</h2>
                    <p class="cta-footer-copy">Available for Unity VR / XR engineering, performance audits, and gameplay systems work.</p>
                  </div>
                  <div class="cta-footer-actions">
                    <a href="mailto:ulises.j.alvarenga@gmail.com" class="btn-primary">Get in touch ↗</a>
                    <router-link to="/" class="btn-secondary">Back to Portfolio</router-link>
                  </div>
                </div>
              </div>
            </section>
          </main>

          <Footer />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import SpaceBackground from '@/components/SpaceBackground.vue';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import KpiStrip from '@/components/case-studies/KpiStrip.vue';
import VideoComparisonSlot from '@/components/case-studies/VideoComparisonSlot.vue';
import ArchitectureDiagram from '@/components/case-studies/ArchitectureDiagram.vue';
import CodeSnippetCard from '@/components/case-studies/CodeSnippetCard.vue';
import OwnershipBreakdown from '@/components/case-studies/OwnershipBreakdown.vue';
import {
  projectMeta,
  headlineKpis,
  quest2Metrics,
  ownershipMetrics,
  caseStudies,
} from '@/data/abductDestroyCaseStudies';

export default defineComponent({
  name: 'AbductDestroyCaseStudies',
  components: {
    SpaceBackground,
    Header,
    Footer,
    KpiStrip,
    VideoComparisonSlot,
    ArchitectureDiagram,
    CodeSnippetCard,
    OwnershipBreakdown,
  },
  setup() {
    const route = useRoute();
    const isDesktop = ref(
      typeof window !== 'undefined'
        ? window.matchMedia('(pointer: fine)').matches
        : false,
    );
    const isBinderOpen = ref(true);
    const isMinigameActive = ref(false);
    let mediaQuery: MediaQueryList | null = null;

    const initialHash =
      typeof window !== 'undefined' && window.location.hash
        ? window.location.hash.slice(1)
        : '';
    const initialHashMatch = caseStudies.some((s) => s.id === initialHash)
      ? initialHash
      : '';

    const activeStudyId = ref(initialHashMatch || caseStudies[0]?.id || '');
    const openStudyId = ref<string | null>(initialHashMatch || null);
    let observer: IntersectionObserver | null = null;

    const isExpanded = (id: string): boolean => openStudyId.value === id;

    const startMinigame = () => {
      isMinigameActive.value = true;
      isBinderOpen.value = false;
    };

    const exitMinigame = () => {
      isMinigameActive.value = false;
      isBinderOpen.value = true;
    };

    const toggleStudy = (id: string) => {
      if (openStudyId.value === id) {
        openStudyId.value = null;
      } else {
        openStudyId.value = id;
        activeStudyId.value = id;
        if (typeof window !== 'undefined' && window.history.replaceState) {
          window.history.replaceState(null, '', `#${id}`);
        }
      }
    };

    const openAndScrollTo = async (id: string) => {
      openStudyId.value = id;
      activeStudyId.value = id;
      if (typeof window !== 'undefined' && window.history.replaceState) {
        window.history.replaceState(null, '', `#${id}`);
      }
      await nextTick();
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    watch(
      () => route.hash,
      (newHash) => {
        const hashId = newHash ? newHash.slice(1) : '';
        if (hashId && caseStudies.some((s) => s.id === hashId)) {
          openStudyId.value = hashId;
          activeStudyId.value = hashId;
        }
      },
    );

    const onMediaChange = (event: MediaQueryListEvent) => {
      isDesktop.value = event.matches;
      if (!event.matches) {
        isMinigameActive.value = false;
        isBinderOpen.value = true;
      }
    };

    onMounted(async () => {
      if (typeof window !== 'undefined') {
        mediaQuery = window.matchMedia('(pointer: fine)');
        isDesktop.value = mediaQuery.matches;
        mediaQuery.addEventListener('change', onMediaChange);
      }

      if (initialHashMatch) {
        await nextTick();
        const target = document.getElementById(initialHashMatch);
        if (target) {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }

      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(
          (entries) => {
            const visible = entries
              .filter((entry) => entry.isIntersecting)
              .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            if (visible[0]?.target?.id) {
              activeStudyId.value = visible[0].target.id;
            }
          },
          { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
        );

        caseStudies.forEach((study) => {
          const el = document.getElementById(study.id);
          if (el) observer?.observe(el);
        });
      }
    });

    onBeforeUnmount(() => {
      mediaQuery?.removeEventListener('change', onMediaChange);
      observer?.disconnect();
    });

    return {
      isDesktop,
      isBinderOpen,
      isMinigameActive,
      startMinigame,
      exitMinigame,
      projectMeta,
      headlineKpis,
      quest2Metrics,
      ownershipMetrics,
      caseStudies,
      activeStudyId,
      isExpanded,
      toggleStudy,
      openAndScrollTo,
    };
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';
@import '../css/design-system.less';

.layout-case-studies {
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
  gap: 6px;
  pointer-events: auto;
}

.binder-tab {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  min-height: 62px;
  padding: 0.85rem 0.35rem;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none;
  border: 1px solid var(--color-border-strong);
  border-left: none;
  cursor: pointer;

  &--cobalt {
    background: var(--color-cobalt);
    color: var(--color-white);
    border-color: #3B82F6;

    &:hover,
    &.binder-tab--active {
      background: var(--color-cobalt-hover);
      width: 56px;
    }
  }

  &--amber {
    background: var(--color-amber);
    color: var(--color-amber-ink);
    border-color: var(--color-amber);
  }

  &--latch {
    background: var(--color-surface-raised);
    color: var(--color-text-primary);
    margin-bottom: 6px;
  }
}

.cs-main {
  flex: 1;
}

.cs-hero {
  padding: var(--space-8) 0 var(--space-10);
  border-bottom: 1px solid var(--color-border);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--color-amber);
  text-decoration: none;
  margin-bottom: var(--space-5);

  &:hover {
    text-decoration: underline;
  }
}

.cs-title {
  margin: 0 0 var(--space-2);
  font-size: clamp(1.9rem, 3.2vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.08;
  color: var(--color-text-primary);
}

.cs-role {
  margin: 0 0 var(--space-4);
  font-family: var(--font-sans);
  font-size: 0.875rem;
  color: var(--color-accent);
}

.cs-headline {
  margin: 0 0 var(--space-3);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
  max-width: 70ch;
}

.cs-summary {
  margin: 0 0 var(--space-6);
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--color-text-secondary);
  max-width: 72ch;
}

.meta-strip {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  margin: 0 0 var(--space-6);
  border-top: 1px solid var(--color-border-strong);
  border-left: 1px solid var(--color-border-strong);
  background: var(--color-surface);
}

.meta-item {
  padding: 0.7rem 0.9rem;
  border-right: 1px solid var(--color-border-strong);
  border-bottom: 1px solid var(--color-border-strong);

  dt {
    font-family: var(--font-mono);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--color-text-muted);
    margin-bottom: 0.2rem;
  }

  dd {
    margin: 0;
    font-size: var(--text-sm);
    font-weight: 600;
    color: var(--color-text-primary);
  }
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-8);
}

.cs-band {
  padding: var(--space-10) 0;
  border-bottom: 1px solid var(--color-border);
}

.deep-dives-bar {
  margin-bottom: var(--space-5);
}

.deep-dives-heading {
  margin: 0 0 var(--space-1);
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

.deep-dives-copy {
  margin: 0;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  max-width: 68ch;
}

.cs-sticky-nav {
  position: sticky;
  top: 4rem;
  z-index: 40;
  background: #0E1219;
  border-bottom: 1px solid var(--color-border-strong);
}

.cs-nav-inner {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  overflow-x: auto;
  padding-top: 0.45rem;
  padding-bottom: 0.45rem;
}

.cs-nav-link {
  display: inline-flex;
  align-items: center;
  padding: 0.38rem 0.7rem;
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  text-decoration: none;
  border: 1px solid transparent;
  white-space: nowrap;

  &:hover {
    color: var(--color-text-primary);
    background: var(--color-surface);
    border-color: var(--color-border);
  }

  &--active {
    color: var(--color-white);
    background: var(--color-cobalt);
    border-color: var(--color-cobalt);
  }

  &:focus-visible {
    outline: 2px solid var(--color-amber);
    outline-offset: -2px;
  }
}

.cs-studies-container {
  padding-top: var(--space-10);
  padding-bottom: var(--space-10);
}

.accordion-list {
  border-top: 1px solid var(--color-border-strong);
}

.study-article {
  scroll-margin-top: 8.5rem;
  border-bottom: 1px solid var(--color-border-strong);
  background: var(--color-bg);
}

.study-trigger {
  appearance: none;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-4);
  background: var(--color-bg);
  border: none;
  text-align: left;
  cursor: pointer;
  color: inherit;

  @media (min-width: 900px) {
    flex-direction: row;
    align-items: center;
    padding: var(--space-4) var(--space-5);
  }

  &:hover {
    background: var(--color-surface-raised);
  }

  &:focus-visible {
    outline: 2px solid var(--color-amber);
    outline-offset: -2px;
  }
}

.study-article--open > .study-trigger {
  background: var(--color-surface-raised);
  border-bottom: 1px solid var(--color-border);
}

.study-trigger-main {
  min-width: 0;
  flex: 1;
}

.study-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.45rem 0.75rem;
  margin-bottom: 0.2rem;
}

.study-title {
  margin: 0;
  font-size: clamp(1.1rem, 1.8vw, 1.28rem);
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--color-text-primary);
}

.study-category {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.study-tldr {
  margin: 0;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  line-height: 1.45;
  color: var(--color-text-secondary);
  max-width: 72ch;
}

.study-trigger-meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-shrink: 0;
}

.study-metric {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 0.22rem 0.5rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.expand-chevron {
  color: var(--color-text-muted);
  flex-shrink: 0;
  transition: transform var(--transition-fast);

  &--open {
    transform: rotate(180deg);
    color: var(--color-amber);
  }
}

.study-ref-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-3);
}

.study-ref-link {
  display: inline-flex;
  align-items: center;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-accent);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &--primary {
    padding: 0.45rem 0.85rem;
    background: var(--color-cobalt);
    border: 1px solid var(--color-cobalt);
    color: var(--color-white);
    font-family: var(--font-display);
    font-weight: 600;

    &:hover {
      background: var(--color-cobalt-hover);
      border-color: var(--color-accent);
      text-decoration: none;
    }
  }
}

.shader-gallery-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.shader-gallery-group {
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.shader-group-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 0.75rem;
  margin-bottom: var(--space-3);
}

.shader-group-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.shader-group-sub {
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.shader-slot-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  &--single {
    @media (min-width: 768px) {
      grid-template-columns: minmax(0, 1fr);
      max-width: 520px;
    }
  }
}

.shader-slot {
  margin: 0;
  min-width: 0;
}

.shader-slot-img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg);
}

.shader-slot-placeholder {
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 1px dashed var(--color-border-strong);
  background: var(--color-bg);
  color: var(--color-text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-4);
  text-align: center;
}

.shader-slot-format {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--color-accent);
  padding: 0.15rem 0.45rem;
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
}

.shader-slot-label {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  max-width: 36ch;
}

.shader-slot-caption {
  margin-top: var(--space-2);
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.study-body {
  padding: var(--space-6) var(--space-4);
  background: var(--color-surface);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);

  @media (min-width: 900px) {
    padding: var(--space-6) var(--space-5);
  }
}

.study-subheading,
.table-title {
  margin: 0 0 var(--space-3);
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-amber);
}

.study-prose {
  margin: 0;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--color-text-secondary);
  max-width: 74ch;
}

.impl-blocks {
  display: grid;
  gap: var(--space-5);

  @media (min-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-5) var(--space-6);
  }
}

.impl-block {
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
}

.impl-heading {
  margin: 0 0 var(--space-2);
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.impl-list {
  margin: 0;
  padding-left: var(--space-4);
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-text-secondary);

  li {
    margin-bottom: 0.3rem;
  }
}

.code-disclosure {
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg);

  &[open] .code-disclosure-chevron {
    transform: rotate(180deg);
    color: var(--color-amber);
  }

  &[open] .code-disclosure-summary {
    border-bottom: 1px solid var(--color-border);
  }
}

.code-disclosure-summary {
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: 0.7rem var(--space-4);
  background: var(--color-surface);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  cursor: pointer;

  &::-webkit-details-marker {
    display: none;
  }

  &:hover {
    background: var(--color-surface-raised);
  }

  &:focus-visible {
    outline: 2px solid var(--color-amber);
    outline-offset: -2px;
  }
}

.code-disclosure-chevron {
  color: var(--color-text-muted);
  flex-shrink: 0;
  transition: transform var(--transition-fast);
}

.study-snippets {
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.highlights-list {
  margin: 0;
  border-top: 1px solid var(--color-border);
}

.highlight-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.25rem;
  padding: 0.7rem 0;
  border-bottom: 1px solid var(--color-border);

  @media (min-width: 768px) {
    grid-template-columns: 14rem minmax(0, 1fr);
    gap: var(--space-4);
  }

  dd {
    margin: 0;
    font-size: var(--text-sm);
    color: var(--color-text-secondary);
  }
}

.highlight-name {
  font-weight: 600;
  color: var(--color-text-primary);
}

.table-scroll {
  overflow-x: auto;
  border: 1px solid var(--color-border-strong);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-sm);

  th,
  td {
    padding: 0.65rem 0.85rem;
    border-bottom: 1px solid var(--color-border);
    border-right: 1px solid var(--color-border);
    text-align: left;
  }

  th {
    background: #12161F;
    font-family: var(--font-mono);
    font-size: 0.6875rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--color-text-muted);
  }

  td {
    color: var(--color-text-secondary);
    background: var(--color-surface);
  }
}

.study-tables {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.tradeoffs-box {
  padding: var(--space-4) var(--space-5);
  border: 1px solid var(--color-amber);
  background: rgba(234, 179, 8, 0.05);
}

.tradeoffs-title {
  margin: 0 0 var(--space-2);
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-amber);
}

.tradeoffs-list {
  margin: 0;
  padding-left: var(--space-4);
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-text-secondary);

  li {
    margin-bottom: 0.25rem;
  }
}

.cs-cta-footer {
  margin-top: var(--space-8);
  padding: var(--space-6);
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-5);
}

.cta-footer-title {
  margin: 0 0 var(--space-1);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.cta-footer-copy {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.cta-footer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

@keyframes binderSlideIn {
  0% {
    transform: translateX(100%);
    opacity: 0.92;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .binder-window {
    animation: none;
    transition: none;
  }
  .expand-chevron,
  .code-disclosure-chevron {
    transition: none;
  }
}
</style>
