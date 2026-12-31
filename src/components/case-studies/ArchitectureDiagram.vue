<template>
  <figure class="diagram-wrapper">
    <div class="diagram-scroll">
      <!-- 1. TBDR Pipeline -->
      <svg
        v-if="diagramId === 'tbdr-pipeline'"
        viewBox="0 0 880 270"
        class="diagram-svg"
        role="img"
        aria-labelledby="title-tbdr"
      >
        <title id="title-tbdr">Quest 2 URP TBDR Pipeline Before and After Removing _CameraOpaqueTexture</title>
        <defs>
          <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#A6B0C0" />
          </marker>
          <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#5B92FF" />
          </marker>
        </defs>

        <!-- Before Row -->
        <rect x="16" y="16" width="848" height="106" rx="0" fill="rgba(234,179,8,0.06)" stroke="rgba(234,179,8,0.35)" />
        <text x="34" y="40" class="svg-group-label" fill="#EAB308">BEFORE — TBDR STALL EVERY FRAME</text>

        <rect x="34" y="54" width="170" height="52" rx="0" fill="#151922" stroke="#283142" />
        <text x="119" y="77" text-anchor="middle" class="svg-title">Opaque Pass</text>
        <text x="119" y="94" text-anchor="middle" class="svg-sub">Stereo (Both Eyes)</text>

        <line x1="204" y1="80" x2="238" y2="80" stroke="#A6B0C0" stroke-width="1.5" marker-end="url(#arrow-muted)" />

        <rect x="242" y="54" width="190" height="52" rx="0" fill="rgba(234,179,8,0.12)" stroke="#EAB308" />
        <text x="337" y="77" text-anchor="middle" class="svg-title" fill="#EAB308">Fullscreen Resolve</text>
        <text x="337" y="94" text-anchor="middle" class="svg-sub">On-Chip Tile → System RAM</text>

        <line x1="432" y1="80" x2="466" y2="80" stroke="#A6B0C0" stroke-width="1.5" marker-end="url(#arrow-muted)" />

        <rect x="470" y="54" width="186" height="52" rx="0" fill="#151922" stroke="#283142" />
        <text x="563" y="77" text-anchor="middle" class="svg-title">Sample OpaqueTex</text>
        <text x="563" y="94" text-anchor="middle" class="svg-sub">_CameraOpaqueTexture</text>

        <line x1="656" y1="80" x2="690" y2="80" stroke="#A6B0C0" stroke-width="1.5" marker-end="url(#arrow-muted)" />

        <rect x="694" y="54" width="152" height="52" rx="0" fill="#151922" stroke="#EAB308" />
        <text x="770" y="77" text-anchor="middle" class="svg-title">Transparent Pass</text>
        <text x="770" y="94" text-anchor="middle" class="svg-metric" fill="#EAB308">90–95% GPU</text>

        <!-- After Row -->
        <rect x="16" y="146" width="848" height="106" rx="0" fill="rgba(37,99,235,0.06)" stroke="rgba(37,99,235,0.35)" />
        <text x="34" y="170" class="svg-group-label" fill="#5B92FF">AFTER — TILE-LOCAL FAST PATH</text>

        <rect x="34" y="184" width="215" height="52" rx="0" fill="#151922" stroke="#283142" />
        <text x="141" y="207" text-anchor="middle" class="svg-title">Opaque Pass (Stereo)</text>
        <text x="141" y="224" text-anchor="middle" class="svg-sub">Stays in On-Chip Tile Memory</text>

        <line x1="249" y1="210" x2="305" y2="210" stroke="#5B92FF" stroke-width="1.75" marker-end="url(#arrow-accent)" />

        <rect x="309" y="184" width="265" height="52" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="441" y="207" text-anchor="middle" class="svg-title">Procedural Fresnel / Trig</text>
        <text x="441" y="224" text-anchor="middle" class="svg-sub">Alpha Blend · Unlit VFX · No Copy Pass</text>

        <line x1="574" y1="210" x2="630" y2="210" stroke="#5B92FF" stroke-width="1.75" marker-end="url(#arrow-accent)" />

        <rect x="634" y="184" width="212" height="52" rx="0" fill="rgba(37,99,235,0.14)" stroke="#5B92FF" />
        <text x="740" y="207" text-anchor="middle" class="svg-title">Single Tile Resolve</text>
        <text x="740" y="224" text-anchor="middle" class="svg-metric" fill="#ECEAE2">70–80% GPU · 65–70 FPS</text>
      </svg>

      <!-- 1b. Additive Multi-Time-of-Day Baked Lighting Pipeline -->
      <svg
        v-else-if="diagramId === 'additive-lighting-pipeline'"
        viewBox="0 0 880 230"
        class="diagram-svg"
        role="img"
        aria-labelledby="title-additive-lighting"
      >
        <title id="title-additive-lighting">Additive Multi-Time-of-Day Baked Lighting Pipeline</title>
        <defs>
          <marker id="arrow-al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#5B92FF" />
          </marker>
        </defs>

        <!-- Row 1: Load & Rebind -->
        <rect x="18" y="26" width="190" height="64" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="113" y="53" text-anchor="middle" class="svg-title">Mission Lighting Preset</text>
        <text x="113" y="71" text-anchor="middle" class="svg-sub">4 Moods (8 AM → 11 PM)</text>

        <line x1="208" y1="58" x2="234" y2="58" stroke="#5B92FF" stroke-width="1.6" marker-end="url(#arrow-al)" />

        <rect x="238" y="26" width="186" height="64" rx="0" fill="#151922" stroke="#283142" />
        <text x="331" y="53" text-anchor="middle" class="svg-title">Lighting Preset Loader</text>
        <text x="331" y="71" text-anchor="middle" class="svg-sub">Shared Scene &amp; DI Entry</text>

        <line x1="424" y1="58" x2="450" y2="58" stroke="#5B92FF" stroke-width="1.6" marker-end="url(#arrow-al)" />

        <rect x="454" y="26" width="188" height="64" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="548" y="53" text-anchor="middle" class="svg-title">Async Additive Load</text>
        <text x="548" y="71" text-anchor="middle" class="svg-sub">Lightweight LightProbes Scene</text>

        <line x1="642" y1="58" x2="668" y2="58" stroke="#5B92FF" stroke-width="1.6" marker-end="url(#arrow-al)" />

        <rect x="672" y="26" width="190" height="64" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="767" y="53" text-anchor="middle" class="svg-title">Lightmap Rebind</text>
        <text x="767" y="71" text-anchor="middle" class="svg-sub">#index Siblings → Index + ST</text>

        <!-- Return connector down-left from Row 1 to Row 2 -->
        <path d="M 767 90 L 767 114 L 154 114 L 154 134" fill="none" stroke="#5B92FF" stroke-width="1.6" marker-end="url(#arrow-al)" />

        <!-- Row 2: Material Swap, Probe Sync & Release -->
        <rect x="34" y="138" width="240" height="64" rx="0" fill="#151922" stroke="#283142" />
        <text x="154" y="165" text-anchor="middle" class="svg-title">Day/Dark Material Swap</text>
        <text x="154" y="183" text-anchor="middle" class="svg-sub">Iterative · 32 Nodes / Frame</text>

        <line x1="274" y1="170" x2="312" y2="170" stroke="#5B92FF" stroke-width="1.6" marker-end="url(#arrow-al)" />

        <rect x="316" y="138" width="240" height="64" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="436" y="165" text-anchor="middle" class="svg-title">Next-Frame Probe Sync</text>
        <text x="436" y="183" text-anchor="middle" class="svg-sub">LightProbes.Tetrahedralize()</text>

        <line x1="556" y1="170" x2="594" y2="170" stroke="#5B92FF" stroke-width="1.6" marker-end="url(#arrow-al)" />

        <rect x="598" y="138" width="248" height="64" rx="0" fill="rgba(37,99,235,0.14)" stroke="#5B92FF" />
        <text x="722" y="165" text-anchor="middle" class="svg-title">Fade &amp; Gameplay Release</text>
        <text x="722" y="183" text-anchor="middle" class="svg-metric" fill="#ECEAE2">Finish Fade + Unlock Aggro</text>
      </svg>

      <!-- 2. Zenject Mission Core -->
      <svg
        v-else-if="diagramId === 'zenject-mission-core'"
        viewBox="0 0 880 300"
        class="diagram-svg"
        role="img"
        aria-labelledby="title-zenject"
      >
        <title id="title-zenject">Two-Stage Zenject Composition and Struct-Event Mission Core</title>
        <defs>
          <marker id="arrow-z" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#5B92FF" />
          </marker>
        </defs>

        <!-- Installers column -->
        <rect x="20" y="22" width="250" height="256" rx="0" fill="rgba(37,99,235,0.05)" stroke="#283142" />
        <text x="38" y="46" class="svg-group-label" fill="#5B92FF">ZENJECT SCENE COMPOSITION</text>

        <rect x="38" y="64" width="214" height="54" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="145" y="87" text-anchor="middle" class="svg-title">GameInstaller</text>
        <text x="145" y="104" text-anchor="middle" class="svg-sub">Shared Core Services</text>

        <rect x="38" y="132" width="214" height="58" rx="0" fill="#151922" stroke="#283142" />
        <text x="145" y="155" text-anchor="middle" class="svg-title">CaptureWinInstaller</text>
        <text x="145" y="172" text-anchor="middle" class="svg-sub">Normal · Bonus · Boss · GiftDrop</text>

        <rect x="38" y="204" width="214" height="58" rx="0" fill="#151922" stroke="#283142" />
        <text x="145" y="227" text-anchor="middle" class="svg-title">Torture.MissionInstaller</text>
        <text x="145" y="244" text-anchor="middle" class="svg-sub">44-File Isolated Sub-Domain</text>

        <!-- Event Flow -->
        <rect x="316" y="48" width="186" height="54" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="409" y="71" text-anchor="middle" class="svg-title">GameplayEvent (struct)</text>
        <text x="409" y="88" text-anchor="middle" class="svg-sub">Value-Type Factories</text>

        <line x1="409" y1="102" x2="409" y2="128" stroke="#5B92FF" stroke-width="1.6" marker-end="url(#arrow-z)" />

        <rect x="316" y="132" width="186" height="52" rx="0" fill="#151922" stroke="#283142" />
        <text x="409" y="155" text-anchor="middle" class="svg-title">GameplayEventBus</text>
        <text x="409" y="172" text-anchor="middle" class="svg-sub">→ GameplayEventListener</text>

        <line x1="409" y1="184" x2="409" y2="210" stroke="#5B92FF" stroke-width="1.6" marker-end="url(#arrow-z)" />

        <rect x="316" y="214" width="186" height="54" rx="0" fill="rgba(37,99,235,0.12)" stroke="#5B92FF" />
        <text x="409" y="237" text-anchor="middle" class="svg-title">GameRuleSystem</text>
        <text x="409" y="254" text-anchor="middle" class="svg-sub">ProcessEvent()</text>

        <!-- Lines from Installers -->
        <line x1="252" y1="91" x2="316" y2="232" stroke="#283142" stroke-width="1.4" stroke-dasharray="4 4" />
        <line x1="252" y1="161" x2="548" y2="236" stroke="#5B92FF" stroke-width="1.2" stroke-dasharray="4 4" />
        <line x1="252" y1="233" x2="548" y2="246" stroke="#5B92FF" stroke-width="1.2" stroke-dasharray="4 4" />

        <!-- Right column consumers -->
        <line x1="502" y1="230" x2="548" y2="86" stroke="#5B92FF" stroke-width="1.5" marker-end="url(#arrow-z)" />
        <line x1="502" y1="240" x2="548" y2="158" stroke="#5B92FF" stroke-width="1.5" marker-end="url(#arrow-z)" />
        <line x1="502" y1="248" x2="548" y2="240" stroke="#5B92FF" stroke-width="1.5" marker-end="url(#arrow-z)" />

        <rect x="552" y="48" width="308" height="64" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="706" y="72" text-anchor="middle" class="svg-title">ObjectiveSystem</text>
        <text x="706" y="90" text-anchor="middle" class="svg-sub">[SerializeReference] ObjectiveFactory</text>
        <text x="706" y="104" text-anchor="middle" class="svg-sub">Zero type switches (OCP)</text>

        <rect x="552" y="130" width="308" height="54" rx="0" fill="#151922" stroke="#283142" />
        <text x="706" y="153" text-anchor="middle" class="svg-title">ScoreSystem</text>
        <text x="706" y="170" text-anchor="middle" class="svg-sub">Shared Scoring &amp; Multipliers</text>

        <rect x="552" y="202" width="308" height="66" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="706" y="226" text-anchor="middle" class="svg-title">WinConditionSystemBase</text>
        <text x="706" y="244" text-anchor="middle" class="svg-sub">Idempotent · Isolated try/catch</text>
        <text x="706" y="258" text-anchor="middle" class="svg-sub">2 MB Rotating MissionFlowLog</text>
      </svg>

      <!-- 3. Procedural City Pipeline -->
      <svg
        v-else-if="diagramId === 'procedural-city-pipeline'"
        viewBox="0 0 880 230"
        class="diagram-svg"
        role="img"
        aria-labelledby="title-city"
      >
        <title id="title-city">Retired Async Procedural City Generator Pipeline</title>
        <defs>
          <marker id="arrow-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#5B92FF" />
          </marker>
        </defs>

        <!-- Row 1 -->
        <rect x="18" y="84" width="136" height="60" rx="0" fill="#151922" stroke="#283142" />
        <text x="86" y="110" text-anchor="middle" class="svg-title">Seeded RNG</text>
        <text x="86" y="128" text-anchor="middle" class="svg-sub">CustomRandom</text>

        <line x1="154" y1="114" x2="184" y2="114" stroke="#5B92FF" stroke-width="1.6" marker-end="url(#arrow-c)" />

        <rect x="188" y="80" width="174" height="68" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="275" y="106" text-anchor="middle" class="svg-title">Task.Run Tile Grid</text>
        <text x="275" y="124" text-anchor="middle" class="svg-sub">FastNoiseLite + Composable</text>
        <text x="275" y="138" text-anchor="middle" class="svg-sub">GenerationRule Passes</text>

        <!-- Fan-out branches -->
        <path d="M 362 96 L 404 48" stroke="#5B92FF" stroke-width="1.5" fill="none" marker-end="url(#arrow-c)" />
        <path d="M 362 114 L 404 114" stroke="#5B92FF" stroke-width="1.5" fill="none" marker-end="url(#arrow-c)" />
        <path d="M 362 132 L 404 182" stroke="#5B92FF" stroke-width="1.5" fill="none" marker-end="url(#arrow-c)" />

        <rect x="408" y="18" width="206" height="54" rx="0" fill="#151922" stroke="#283142" />
        <text x="511" y="41" text-anchor="middle" class="svg-title">AtlasGenerator (Async)</text>
        <text x="511" y="58" text-anchor="middle" class="svg-sub">Albedo + Normal · 2px Dilation</text>

        <rect x="408" y="87" width="206" height="54" rx="0" fill="#151922" stroke="#283142" />
        <text x="511" y="110" text-anchor="middle" class="svg-title">MeshGenerator (Chunked)</text>
        <text x="511" y="127" text-anchor="middle" class="svg-sub">2×2 Greedy Quad Merging</text>

        <rect x="408" y="156" width="206" height="54" rx="0" fill="#151922" stroke="#283142" />
        <text x="511" y="179" text-anchor="middle" class="svg-title">Frame-Budgeted Props</text>
        <text x="511" y="196" text-anchor="middle" class="svg-sub">Houses · Trees · Roads</text>

        <line x1="614" y1="114" x2="646" y2="114" stroke="#5B92FF" stroke-width="1.5" marker-end="url(#arrow-c)" />
        <line x1="614" y1="183" x2="646" y2="183" stroke="#5B92FF" stroke-width="1.5" marker-end="url(#arrow-c)" />

        <rect x="650" y="87" width="212" height="54" rx="0" fill="#151922" stroke="#283142" />
        <text x="756" y="110" text-anchor="middle" class="svg-title">NavMeshConstructor</text>
        <text x="756" y="127" text-anchor="middle" class="svg-sub">Async Multi-Agent Bake</text>

        <rect x="650" y="156" width="212" height="54" rx="0" fill="rgba(37,99,235,0.12)" stroke="#5B92FF" />
        <text x="756" y="179" text-anchor="middle" class="svg-title">CullingGroup + GPUInstancer</text>
        <text x="756" y="196" text-anchor="middle" class="svg-sub">3 LODs · DrawMeshInstanced</text>
      </svg>

      <!-- 4. Offline-First Online Sync -->
      <svg
        v-else-if="diagramId === 'offline-first-sync'"
        viewBox="0 0 880 286"
        class="diagram-svg"
        role="img"
        aria-labelledby="title-sync"
      >
        <title id="title-sync">Offline-First UGS Analytics, Meta Achievements, and Leaderboards Sync Flow</title>
        <defs>
          <marker id="arrow-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#5B92FF" />
          </marker>
        </defs>

        <!-- Actor Headers -->
        <rect x="44" y="14" width="160" height="36" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="124" y="37" text-anchor="middle" class="svg-title">VR Gameplay</text>

        <rect x="356" y="14" width="180" height="36" rx="0" fill="#151922" stroke="#5B92FF" />
        <text x="446" y="37" text-anchor="middle" class="svg-title">Local Store / Checkpoint</text>

        <rect x="676" y="14" width="170" height="36" rx="0" fill="#151922" stroke="#283142" />
        <text x="761" y="37" text-anchor="middle" class="svg-title">Meta SDK / UGS</text>

        <!-- Lifelines -->
        <line x1="124" y1="50" x2="124" y2="270" stroke="#283142" stroke-dasharray="4 4" />
        <line x1="446" y1="50" x2="446" y2="270" stroke="#283142" stroke-dasharray="4 4" />
        <line x1="761" y1="50" x2="761" y2="270" stroke="#283142" stroke-dasharray="4 4" />

        <!-- Band 1: UGS Analytics -->
        <rect x="20" y="64" width="840" height="60" rx="0" fill="rgba(37,99,235,0.05)" stroke="rgba(40,49,66,0.65)" />
        <text x="34" y="81" class="svg-group-label" fill="#5B92FF">UGS ANALYTICS (CRASH RECOVERY)</text>
        <line x1="124" y1="98" x2="442" y2="98" stroke="#5B92FF" stroke-width="1.5" marker-end="url(#arrow-s)" />
        <text x="285" y="93" text-anchor="middle" class="svg-sub">Checkpoint PendingMissionRecord on Start / Pause / Step</text>
        <line x1="446" y1="112" x2="757" y2="112" stroke="#5B92FF" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#arrow-s)" />
        <text x="603" y="107" text-anchor="middle" class="svg-sub">Flush on next boot if OS killed app while paused</text>

        <!-- Band 2: Meta Achievements -->
        <rect x="20" y="136" width="840" height="66" rx="0" fill="rgba(37,99,235,0.05)" stroke="rgba(40,49,66,0.65)" />
        <text x="34" y="153" class="svg-group-label" fill="#5B92FF">META ACHIEVEMENTS (IDEMPOTENT DELTA SYNC)</text>
        <line x1="124" y1="168" x2="442" y2="168" stroke="#5B92FF" stroke-width="1.5" marker-end="url(#arrow-s)" />
        <text x="285" y="163" text-anchor="middle" class="svg-sub">Persist progress locally first</text>
        <line x1="446" y1="176" x2="757" y2="176" stroke="#5B92FF" stroke-width="1.5" marker-end="url(#arrow-s)" />
        <text x="603" y="171" text-anchor="middle" class="svg-sub">GetProgressByName (read-before-write)</text>
        <line x1="761" y1="191" x2="450" y2="191" stroke="#EAB308" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#arrow-s)" />
        <text x="603" y="187" text-anchor="middle" class="svg-sub">local = max(local, meta) → AddCount(delta)</text>

        <!-- Band 3: Meta Leaderboards -->
        <rect x="20" y="214" width="840" height="58" rx="0" fill="rgba(37,99,235,0.05)" stroke="rgba(40,49,66,0.65)" />
        <text x="34" y="231" class="svg-group-label" fill="#5B92FF">META LEADERBOARDS (OPTIMISTIC LOCAL-FIRST)</text>
        <line x1="761" y1="246" x2="128" y2="246" stroke="#5B92FF" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#arrow-s)" />
        <text x="446" y="241" text-anchor="middle" class="svg-sub">Fetch Top-10 or CenteredOnViewer (12074 = empty page)</text>
        <line x1="446" y1="262" x2="128" y2="262" stroke="#EAB308" stroke-width="1.5" marker-end="url(#arrow-s)" />
        <text x="285" y="258" text-anchor="middle" class="svg-sub">Merge better local record via BoardComposer</text>
      </svg>
    </div>
    <figcaption v-if="caption" class="diagram-caption">{{ caption }}</figcaption>
  </figure>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { DiagramId } from '@/data/abductDestroyCaseStudies';

export default defineComponent({
  name: 'ArchitectureDiagram',
  props: {
    diagramId: {
      type: String as PropType<DiagramId>,
      required: true,
    },
    caption: {
      type: String,
      default: '',
    },
  },
});
</script>

<style scoped lang="less">
@import '../../css/variables.less';

.diagram-wrapper {
  margin: 0;
  border: 1px solid var(--color-border-strong);
  background: #090C11;
  padding: var(--space-4);
}

.diagram-scroll {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.diagram-svg {
  display: block;
  width: 100%;
  min-width: 680px;
  height: auto;
}

.svg-group-label {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
}

.svg-title {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 600;
  fill: #ECEAE2;
}

.svg-sub {
  font-family: var(--font-sans);
  font-size: 11px;
  fill: #A6B0C0;
}

.svg-metric {
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 600;
}

.diagram-caption {
  margin-top: var(--space-3);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
</style>
