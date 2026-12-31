<template>
  <section id="home" class="hero">
    <div class="container">
      <div class="hero-band">
        <h1 class="hero-title">Unity VR/XR gameplay architecture, shaders &amp; optimization</h1>
        <p class="hero-description">
          5 years focused on standalone Meta Quest 2/3. End-to-end gameplay architecture, custom URP/HLSL shaders, GPU/CPU optimization, and internal Unity Editor tooling.
        </p>

        <div class="hero-actions">
          <router-link to="/case-studies/abduct-and-destroy" class="btn-primary">
            Read 7 Case Studies <span aria-hidden="true">→</span>
          </router-link>
          <a href="/cv/ulises-alvarenga-unity-vr-xr.pdf" target="_blank" rel="noopener noreferrer" class="btn-amber">
            Download CV
          </a>
          <a href="#games" class="btn-secondary">Shipped Games</a>
          <a href="https://github.com/Ulysses-Alv" target="_blank" rel="noopener noreferrer" class="btn-ghost">GitHub ↗</a>
        </div>
      </div>

      <div class="index-panel">
        <div class="index-table-wrap">
          <table class="index-table">
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">Status</th>
                <th scope="col">Platform</th>
                <th scope="col">Measured proof / focus</th>
                <th scope="col" class="col-link">Link</th>
              </tr>
            </thead>

            <!-- Group 1: Shipped Games -->
            <tbody class="group-games">
              <tr class="group-row group-row--games">
                <th colspan="5" scope="colgroup">Shipped Games</th>
              </tr>
              <tr class="row-shipped row-featured">
                <td class="cell-name cell-name--shipped">
                  <router-link to="/case-studies/abduct-and-destroy">Abduct &amp; Destroy</router-link>
                </td>
                <td class="cell-status">
                  <span class="status-tag status-tag--shipped">Shipped</span>
                </td>
                <td class="cell-platform">Quest 2 / 3</td>
                <td class="cell-proof cell-metric">GPU 90–95% → 70–80% · 50 → 65–70 FPS · -126.12 MiB · 697 tests</td>
                <td class="col-link">
                  <a
                    href="https://www.meta.com/experiences/abduct-destroy-vr-alien-chaos/26535119446173341/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="row-link-btn row-link-btn--shipped"
                    aria-label="Open Abduct &amp; Destroy on Meta Quest Store"
                  >Meta Quest <span aria-hidden="true">↗</span></a>
                </td>
              </tr>
              <tr class="row-shipped">
                <td class="cell-name cell-name--shipped"><a href="#astropark">AstroPark</a></td>
                <td class="cell-status">
                  <span class="status-tag status-tag--shipped">Shipped</span>
                </td>
                <td class="cell-platform">Meta Quest</td>
                <td class="cell-proof">STT → LLM → Meta TTS voice NPC pipeline &amp; Quest profiling</td>
                <td class="col-link">
                  <a
                    href="https://www.meta.com/es-es/experiences/astropark/6431050480354813/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="row-link-btn row-link-btn--shipped"
                    aria-label="Open AstroPark on Meta Quest Store"
                  >Meta Quest <span aria-hidden="true">↗</span></a>
                </td>
              </tr>
              <tr class="row-shipped">
                <td class="cell-name cell-name--shipped"><a href="#roomaker">Room Maker</a></td>
                <td class="cell-status">
                  <span class="status-tag status-tag--shipped">Shipped</span>
                </td>
                <td class="cell-platform">Android / WebGL</td>
                <td class="cell-proof">Gameplay features &amp; SOLID / GoF architecture refactoring</td>
                <td class="col-link">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.FaRTeam.RoomMakers&amp;pcampaignid=web_share"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="row-link-btn row-link-btn--shipped"
                    aria-label="Open Room Maker on Google Play"
                  >Google Play <span aria-hidden="true">↗</span></a>
                </td>
              </tr>
              <tr class="row-shipped">
                <td class="cell-name cell-name--shipped"><a href="#the-imitation">The Imitation</a></td>
                <td class="cell-status">
                  <span class="status-tag status-tag--shipped">Shipped</span>
                </td>
                <td class="cell-platform">PC &amp; VR (OpenXR)</td>
                <td class="cell-proof">Global Game Jam 2026 entry built for desktop &amp; VR</td>
                <td class="col-link">
                  <a
                    href="https://juanifa.itch.io/the-imitation"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="row-link-btn row-link-btn--shipped"
                    aria-label="Open The Imitation on itch.io"
                  >itch.io <span aria-hidden="true">↗</span></a>
                </td>
              </tr>
              <tr class="row-shipped">
                <td class="cell-name cell-name--shipped"><a href="#wonderland">Wonderland</a></td>
                <td class="cell-status">
                  <span class="status-tag status-tag--shipped">Shipped</span>
                </td>
                <td class="cell-platform">Horizon Worlds</td>
                <td class="cell-proof">Cross-platform Quest, PC &amp; Mobile interactive world</td>
                <td class="col-link">
                  <a
                    href="https://horizon.meta.com/world/10162530732029711/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="row-link-btn row-link-btn--shipped"
                    aria-label="Open Wonderland on Horizon Worlds"
                  >Horizon <span aria-hidden="true">↗</span></a>
                </td>
              </tr>
            </tbody>

            <!-- Group 2: Apps, Tools & Open-Source Projects -->
            <tbody class="group-projects">
              <tr class="group-row group-row--projects">
                <th colspan="5" scope="colgroup">Apps, Tools &amp; Open-Source Projects</th>
              </tr>
              <tr>
                <td class="cell-name cell-name--project"><a href="#tools">FitApp &amp; FitWeb</a></td>
                <td class="cell-status">
                  <span class="status-tag status-tag--live">Live</span>
                </td>
                <td class="cell-platform">Android / Web</td>
                <td class="cell-proof">Local-first fitness &amp; strength analytics · Kotlin / Compose + React</td>
                <td class="col-link">
                  <a
                    href="https://fitapp.vlys.com.ar"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="row-link-btn"
                    aria-label="Open FitApp &amp; FitWeb"
                  >Open App <span aria-hidden="true">↗</span></a>
                </td>
              </tr>
              <tr>
                <td class="cell-name cell-name--project">
                  <a href="https://github.com/Ulysses-Alv/impostor-for-unity" target="_blank" rel="noopener noreferrer">Impostor for Unity</a>
                </td>
                <td class="cell-status">
                  <span class="status-tag status-tag--github">GitHub</span>
                </td>
                <td class="cell-platform">Unity 6.3 / URP</td>
                <td class="cell-proof">Multi-view camera-facing impostor baker for last-LOD static props</td>
                <td class="col-link">
                  <a
                    href="https://github.com/Ulysses-Alv/impostor-for-unity"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="row-link-btn"
                    aria-label="Open Impostor for Unity on GitHub"
                  >GitHub <span aria-hidden="true">↗</span></a>
                </td>
              </tr>
              <tr>
                <td class="cell-name cell-name--project">
                  <a href="https://github.com/Ulysses-Alv/unity-lightmap-switcher" target="_blank" rel="noopener noreferrer">Lightmap Switcher</a>
                </td>
                <td class="cell-status">
                  <span class="status-tag status-tag--github">GitHub</span>
                </td>
                <td class="cell-platform">Unity 6 / UPM</td>
                <td class="cell-proof">Runtime switching of pre-baked lightmaps, skyboxes &amp; additive lighting scenes</td>
                <td class="col-link">
                  <a
                    href="https://github.com/Ulysses-Alv/unity-lightmap-switcher"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="row-link-btn"
                    aria-label="Open Lightmap Switcher for Unity on GitHub"
                  >GitHub <span aria-hidden="true">↗</span></a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'Hero',
});
</script>

<style scoped lang="less">
@import '../css/variables.less';
@import '../css/design-system.less';

.hero {
  padding: var(--space-10) 0 var(--space-12);
  border-bottom: 1px solid var(--color-border);
}

.hero-band {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding-bottom: var(--space-6);
  margin-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);
}

.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.2vw, 2.85rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
  margin: 0;
  max-width: 36ch;
  text-wrap: balance;
}

.hero-description {
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--color-text-secondary);
  margin: 0;
  max-width: 60ch;
  text-wrap: pretty;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2-5);
  margin-top: var(--space-1);
}

.index-panel {
  width: 100%;
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  min-width: 0;
}

.index-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.index-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
  text-align: left;

  thead th {
    font-family: var(--font-sans);
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--color-text-muted);
    padding: 0.65rem 1rem;
    border-bottom: 1px solid var(--color-border-strong);
    background: #10141C;
    white-space: nowrap;
  }

  td {
    padding: 0.8rem 1rem;
    border-bottom: 1px solid var(--color-border);
    vertical-align: middle;
    color: var(--color-text-secondary);
  }

  tbody:last-child tr:last-child td {
    border-bottom: none;
  }

  tbody tr:not(.group-row) {
    transition: background var(--transition-fast);

    &:hover {
      background: var(--color-surface-raised);
    }
  }
}

.col-link {
  text-align: right;
  white-space: nowrap;
}

// === Visual Group Separators ===
.group-row th {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.5rem 1rem;
  border-bottom: 1px solid var(--color-border-strong);
  background: var(--color-bg-deep);
}

.group-row--games th {
  color: var(--color-amber);
}

.group-row--projects th {
  color: var(--color-text-muted);
  border-top: 2px solid var(--color-border-strong);
  padding-top: 0.65rem;
}

.row-featured {
  background: rgba(37, 99, 235, 0.09);
}

// === Title Hierarchy ===
.cell-name {
  font-family: var(--font-display);
  font-size: 1rem;
  white-space: nowrap;

  a {
    text-decoration: none;
    transition: color var(--transition-fast);

    &:hover {
      color: var(--color-amber);
      text-decoration: underline;
    }
  }

  &--shipped {
    font-weight: 700;
    color: var(--color-text-primary);

    a {
      color: var(--color-text-primary);
    }
  }

  &--project {
    font-weight: 600;
    color: var(--color-text-secondary);

    a {
      color: var(--color-text-secondary);

      &:hover {
        color: var(--color-text-primary);
      }
    }
  }
}

// === Status Badges (2nd Column) ===
.cell-status {
  white-space: nowrap;
}

.status-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 74px;
  padding: 0.22rem 0.55rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border: 1px solid transparent;

  &--shipped {
    background: var(--color-amber);
    border-color: var(--color-amber);
    color: var(--color-amber-ink);
    font-weight: 700;
  }

  &--live {
    background: rgba(37, 99, 235, 0.16);
    border-color: rgba(91, 146, 255, 0.45);
    color: var(--color-accent);
    font-weight: 600;
  }

  &--github {
    background: var(--color-bg);
    border-color: var(--color-border-strong);
    color: var(--color-text-muted);
    font-weight: 500;
  }
}

.cell-platform {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.cell-proof {
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.cell-metric {
  font-family: var(--font-mono);
  font-size: 0.84rem;
  color: #D4DCE8;
  font-variant-numeric: tabular-nums;
}

// === Link Column Buttons (Final Column) ===
.row-link-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  min-width: 108px;
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 600;
  padding: 0.34rem 0.7rem;
  border: 1px solid var(--color-border-strong);
  color: var(--color-text-secondary);
  background: var(--color-bg);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);

  &:hover {
    background: var(--color-surface-raised);
    border-color: var(--color-accent);
    color: var(--color-text-primary);
  }

  &:focus-visible {
    outline: 2px solid var(--color-amber);
    outline-offset: 2px;
  }

  &--shipped {
    background: rgba(37, 99, 235, 0.14);
    border-color: rgba(91, 146, 255, 0.45);
    color: var(--color-text-primary);

    &:hover {
      background: var(--color-cobalt);
      border-color: var(--color-cobalt);
      color: var(--color-white);
    }
  }
}
</style>
