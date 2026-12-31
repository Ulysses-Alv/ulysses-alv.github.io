<template>
  <section id="experience" class="resume-section">
    <span id="resume" class="anchor-offset"></span>
    <div class="container">
      <div class="resume-heading">
        <SectionHeader
          title="Experience & Skills"
          tagline="Professional track record, technical skills, and background."
        />

        <div class="resume-download">
          <a
            href="/cv/ulises-alvarenga-unity-vr-xr.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-amber"
          >
            Download PDF CV
          </a>
        </div>
      </div>

      <div class="resume-overview">
        <!-- Work Experience -->
        <div class="resume-block">
          <h3 class="block-title">Work experience</h3>

          <!-- Studio Soup -->
          <div class="job">
            <div class="job-header">
              <div>
                <h4 class="job-title">Studio Soup — VR / XR Game Developer</h4>
                <span class="job-role">Meta Quest 2/3 · Gameplay Architecture, Optimization &amp; Shaders</span>
              </div>
              <span class="job-date">2024 – PRESENT</span>
            </div>

            <div class="job-project">
              <h5 class="job-project-title">Abduct &amp; Destroy <span class="job-project-meta">(Meta Quest 2/3) — End-to-End Technical Ownership</span></h5>
              <ul class="job-bullets">
                <li><strong>Quest 2/3 optimization &amp; shaders:</strong> Dropped stereo <code>_CameraOpaqueTexture</code> passes, wrote zero-texture HLSL and vertex-offloaded Unlit shaders, and cut <strong>126 MiB (-19.6%)</strong> of assets — lowering Quest 2 GPU load from <strong>90–95% → 70–80%</strong> and raising framerate from <strong>~50 → 65–70 FPS</strong>.</li>
                <li><strong>Multi-time-of-day baked lighting:</strong> Ported a Lightmap Switcher to Unity 6 URP to ship <strong>4 baked times of day</strong> on one shared city scene with additive probe rebuilding (later extracted as an open-source UPM package).</li>
                <li><strong>Architecture, testing &amp; PR reviews:</strong> Built a <strong>5-mode Zenject mission core</strong> backed by <strong>697 EditMode NUnit tests</strong> and a headset-free PC playtest mode; reviewed and merged <strong>~95% of team PRs</strong>.</li>
                <li><strong>VR interactions &amp; Boss AI:</strong> Built physics-driven cockpit controls, an articulated UFO abduction hose with procedural animation, and a multi-phase quadruped Boss with smart projectile aiming.</li>
                <li><strong>Offline-safe services &amp; Editor tools:</strong> Shipped offline-first Meta Achievements/Leaderboards and UGS Analytics, plus internal Editor tools (material analyzer, batch texture capper, 10× combat-balance probe).</li>
              </ul>
              <router-link to="/case-studies/abduct-and-destroy" class="job-case-study-link">
                Read Abduct &amp; Destroy Case Studies <span aria-hidden="true">→</span>
              </router-link>
            </div>

            <div class="job-project">
              <h5 class="job-project-title">Astropark <span class="job-project-meta">(Published on Meta Quest)</span></h5>
              <ul class="job-bullets">
                <li>Optimized standalone Quest performance by profiling CPU/GPU bottlenecks and reducing rendering cost through draw-call reduction, batching, and material/texture simplification.</li>
                <li>Designed and implemented a real-time VR NPC voice pipeline (STT → LLM → TTS) with context/token control, retries, and latency-aware fallbacks.</li>
                <li>Built a REST API–driven in-game news system and implemented a new minigame alongside core VR interactions.</li>
              </ul>
            </div>

            <div class="job-tech">
              <span class="pill-accent">Unity 6</span>
              <span class="pill-accent">C#</span>
              <span class="pill-accent">OpenXR</span>
              <span class="pill-accent">Meta Quest 2/3</span>
              <span class="pill-accent">URP / HLSL</span>
              <span class="pill-accent">SRP Batcher</span>
              <span class="pill-accent">Zenject</span>
              <span class="pill-accent">Animation Rigging</span>
              <span class="pill-accent">UI Toolkit</span>
              <span class="pill-accent">LLM / STT-TTS</span>
            </div>
          </div>

          <!-- Freelance -->
          <div class="job">
            <div class="job-header">
              <div>
                <h4 class="job-title">Freelance — Unity Developer</h4>
                <span class="job-role">VR &amp; Cross-Platform Gameplay, Consulting &amp; Optimization</span>
              </div>
              <span class="job-date">2021 – PRESENT</span>
            </div>

            <ul class="job-bullets">
              <li>Delivered Unity VR and cross-platform client work covering gameplay systems, technical consulting, refactoring, and standalone performance optimization.</li>
            </ul>

            <div class="job-tech">
              <span class="pill-accent">Unity</span>
              <span class="pill-accent">C#</span>
              <span class="pill-accent">VR / XR</span>
              <span class="pill-accent">Refactoring</span>
              <span class="pill-accent">Performance Optimization</span>
              <span class="pill-accent">Git</span>
            </div>
          </div>

          <!-- F.a.R Team -->
          <div class="job">
            <div class="job-header">
              <div>
                <h4 class="job-title">F.a.R Team — Unity Developer</h4>
                <span class="job-role">Game Systems &amp; Architecture Refactoring</span>
              </div>
              <span class="job-date">2022 – 2024</span>
            </div>

            <ul class="job-bullets">
              <li>Developed <strong>Room Makers</strong> features and refactored gameplay systems using SOLID principles and design patterns; collaborated via Git, Jira, and Trello.</li>
            </ul>

            <div class="job-tech">
              <span class="pill-accent">Unity</span>
              <span class="pill-accent">C#</span>
              <span class="pill-accent">SOLID</span>
              <span class="pill-accent">Design Patterns</span>
              <span class="pill-accent">Android</span>
              <span class="pill-accent">Git</span>
            </div>
          </div>
        </div>

        <!-- Skills Pillars -->
        <div class="resume-block">
          <h3 class="block-title">Technical skills</h3>
          <div class="skills-pillars-grid">
            <div class="pillar-card">
              <h4 class="pillar-title">VR / XR</h4>
              <p class="pillar-content">
                Unity 6, C#, OpenXR, Meta Quest 2/3, XRI.
              </p>
            </div>

            <div class="pillar-card">
              <h4 class="pillar-title">Graphics &amp; Performance</h4>
              <p class="pillar-content">
                URP, HLSL, Shader Graph, Vulkan, Unity Profiler, Frame Debugger.
              </p>
            </div>

            <div class="pillar-card">
              <h4 class="pillar-title">Architecture &amp; Tooling</h4>
              <p class="pillar-content">
                Zenject, Animation Rigging, UI Toolkit, Custom Editor Tools, NUnit.
              </p>
            </div>

            <div class="pillar-card">
              <h4 class="pillar-title">Integrations &amp; Workflow</h4>
              <p class="pillar-content">
                Meta SDK, UGS Analytics, REST APIs, Firebase, Git, CI/CD.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Education & Languages ledger -->
      <div class="credentials-grid">
        <div class="resume-block">
          <h3 class="block-title">Education &amp; training</h3>
          <div class="education-grid">
            <div class="edu-item">
              <h4 class="edu-title">National University of Quilmes</h4>
              <p class="edu-degree">B.S. in Computer Science <em>(2022 – Present, in progress)</em></p>
            </div>
            <div class="edu-item">
              <h4 class="edu-title">Diploma in Digital Visual Arts</h4>
              <p class="edu-degree">Photography, image editing, and film direction — lighting, framing, composition <em>(2020 – 2022)</em>.</p>
            </div>
            <div class="edu-item">
              <h4 class="edu-title">Design Patterns for Videogames — Daniel Parra</h4>
              <p class="edu-degree">SOLID, GoF patterns, and Unity architecture <em>(2023)</em>.</p>
            </div>
          </div>
        </div>

        <div class="resume-block">
          <h3 class="block-title">Languages</h3>
          <div class="languages-grid">
            <div class="lang-item">
              <h4 class="lang-name">Spanish</h4>
              <p class="lang-level">Native</p>
            </div>
            <div class="lang-item">
              <h4 class="lang-name">English</h4>
              <p class="lang-level">B2 Certified (Professional Working Proficiency)</p>
            </div>
          </div>
        </div>
      </div>

      <div class="contact-invitation">
        <h2>Let's build something together.</h2>
        <a href="mailto:ulises.j.alvarenga@gmail.com" class="btn-primary">Get in touch ↗</a>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import SectionHeader from '@/components/SectionHeader.vue';

export default defineComponent({
  name: 'Resume',
  components: {
    SectionHeader,
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';
@import '../css/design-system.less';

.resume-section {
  padding: var(--space-14) 0;
}

.anchor-offset {
  display: block;
  position: relative;
  top: -80px;
  visibility: hidden;
}

.resume-heading {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);

  :deep(.section-header-wrapper) {
    flex: 1;
    margin-bottom: 0;
  }

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
}

.resume-download {
  flex-shrink: 0;
}

.resume-overview {
  display: grid;
  gap: var(--space-8);
  margin-top: var(--space-8);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  }
}

.resume-block {
  min-width: 0;
  margin-bottom: var(--space-10);
}

.block-title {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-amber);
  margin: 0 0 var(--space-5);
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--color-border-strong);
}

// === Jobs Ledger ===
.job {
  padding: var(--space-5) 0;
  border-bottom: 1px solid var(--color-border);

  &:first-of-type {
    padding-top: 0;
  }

  &:last-child {
    border-bottom: none;
  }
}

.job-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.job-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.2;
}

.job-role {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  margin-top: 0.25rem;
}

.job-date {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-primary);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  padding: 0.25rem 0.6rem;
  font-variant-numeric: tabular-nums;
}

.job-project {
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);

  &:first-of-type {
    margin-top: 0;
    padding-top: 0;
    border-top: 0;
  }
}

.job-project-title {
  margin: 0 0 var(--space-2);
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.job-project-meta {
  font-size: 0.9375rem;
  font-weight: 400;
  color: var(--color-text-secondary);
}

.job-bullets {
  margin: 0 0 var(--space-3);
  padding-left: var(--space-4);
  color: var(--color-text-secondary);
  font-size: 1rem;
  line-height: 1.68;
  max-width: 66ch;
  text-wrap: pretty;

  li {
    margin-bottom: 0.6rem;

    strong {
      color: var(--color-text-primary);
    }

    code {
      font-family: var(--font-mono);
      font-size: 0.84em;
      color: var(--color-text-primary);
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      padding: 0.05rem 0.28rem;
    }
  }
}

.job-case-study-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-amber);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.job-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: var(--space-3);
}

// === Skills Pillars ===
.skills-pillars-grid {
  display: flex;
  flex-direction: column;
}

.pillar-card {
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--color-border);

  &:first-child {
    padding-top: 0;
  }
}

.pillar-title {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 0.35rem;
}

.pillar-content {
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--color-text-secondary);
  margin: 0;
}

// === Credentials Grid ===
.credentials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border);

  @media (min-width: 1024px) {
    grid-template-columns: 1.4fr 1fr;
  }
}

.education-grid,
.languages-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.edu-title,
.lang-name {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 0.25rem;
}

.edu-degree,
.lang-level {
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--color-text-secondary);
  margin: 0;
}

.contact-invitation {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 2.5vw, 2rem);
    font-weight: 700;
    letter-spacing: 0.03em;
    color: var(--color-text-primary);
    margin: 0;
  }
}
</style>
