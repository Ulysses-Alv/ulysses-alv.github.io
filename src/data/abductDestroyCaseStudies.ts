export type DiagramId =
  | 'tbdr-pipeline'
  | 'additive-lighting-pipeline'
  | 'zenject-mission-core'
  | 'procedural-city-pipeline'
  | 'offline-first-sync';

export interface KpiItem {
  value: string;
  label: string;
  sublabel: string;
  highlight?: boolean;
}

export interface Quest2MetricRow {
  label: string;
  beforeMin: number;
  beforeMax: number;
  afterMin: number;
  afterMax: number;
  unit: string;
  lowerIsBetter: boolean;
  scaleMax: number;
}

export interface AssetReductionRow {
  asset: string;
  type: 'Cubemap' | 'Texture2D';
  before: number;
  after: number;
}

export interface BuildReportData {
  provenance: 'repo_verified_buildreport_csv';
  date: string;
  objectCount: number;
  cappedTextures: number;
  unit: 'MiB';
  totals: {
    sourceAssetsBefore: number;
    sourceAssetsAfter: number;
    sourceAssetsDelta: number;
    sourceAssetsDeltaPct: number;
    texturesAndCubemapsBefore: number;
    texturesAndCubemapsAfter: number;
    texturesAndCubemapsDelta: number;
    texturesAndCubemapsDeltaPct: number;
  };
  topAssetReductions: AssetReductionRow[];
}

export interface OwnershipMetric {
  metric: string;
  pct: number;
  displayPct?: string;
  emphasis?: boolean;
}

export interface MediaPlaceholderSlot {
  caption: string;
  formatHint?: string;
  src?: string;
}

export interface ShaderMediaGroup {
  shaderName: string;
  subtitle: string;
  slots: MediaPlaceholderSlot[];
}

export interface CaseStudyTable {
  title: string;
  caption?: string;
  columns: string[];
  rows: string[][];
}

export interface CodeSnippet {
  title: string;
  subsystem: string;
  language: 'HLSL' | 'C#';
  note?: string;
  code: string;
}

export interface ImplementationBlock {
  heading: string;
  bullets: string[];
}

export interface HighlightItem {
  name: string;
  summary: string;
}

export interface CaseStudyEntry {
  id: string;
  shortTitle: string;
  title: string;
  category: string;
  tldrMetric: string;
  tldrLine: string;
  referenceLinks?: { label: string; url: string; primary?: boolean }[];
  problem: string;
  diagramId?: DiagramId;
  diagramCaption?: string;
  implementation: ImplementationBlock[];
  highlightsTitle?: string;
  highlights?: HighlightItem[];
  mediaGalleryTitle?: string;
  mediaGallery?: ShaderMediaGroup[];
  tables?: CaseStudyTable[];
  codeSnippets?: CodeSnippet[];
  tradeoffs: string[];
}

export const projectMeta = {
  title: 'Abduct & Destroy',
  studio: 'Studio Soup',
  roleBadge: 'Unity VR Engineer · Gameplay, Shaders & Quest Optimization',
  platform: 'Meta Quest 2 (XR2 Gen 1) & Meta Quest 3 (XR2 Gen 2)',
  engine: 'Unity 6000.0.63f1 LTS · URP (Forward, Vulkan, Single-Pass Instanced)',
  timeline: '24 months',
  teamContext: '~9 contributors + AI coding tools',
  storeUrl: 'https://www.meta.com/experiences/abduct-destroy-vr-alien-chaos/26535119446173341/',
  headline:
    'Built from first prototype to a shipped Meta Quest 2/3 release.',
  heroSummary:
    '24 months at Studio Soup working on gameplay systems, URP/HLSL shaders, Quest 2/3 optimization, and ~95% of team PR reviews. Cut Quest 2 GPU load from 90–95% to 70–80%, raised framerate from ~50 to 65–70 FPS, and removed 126.12 MiB of texture and asset weight.',
  stack: [
    'Unity 6000.0.63f1 LTS',
    'URP / Vulkan',
    'Single-Pass Instanced',
    'HLSL / Shader Graph',
    'SRP Batcher',
    'OpenXR & XRI',
    'Meta Platform SDK',
    'Zenject',
    'Animation Rigging',
    'UI Toolkit & IMGUI',
    'DOTween',
    'QuickSave',
    'UGS Analytics',
    'NUnit EditMode',
  ],
};

export const headlineKpis: KpiItem[] = [
  {
    value: '90–95% → 70–80%',
    label: 'Quest 2 Avg GPU Load',
    sublabel: 'Standalone profiling pass',
    highlight: true,
  },
  {
    value: '~50 → 65–70 FPS',
    label: 'Quest 2 Avg Framerate',
    sublabel: 'Headset-measured average',
    highlight: true,
  },
  {
    value: '-126.12 MiB',
    label: 'Build Asset Payload',
    sublabel: '642.24 → 516.12 MiB (-19.6%)',
  },
  {
    value: '697 Tests',
    label: 'EditMode NUnit Suite',
    sublabel: '132 files · 21,147 LOC',
  },
  {
    value: '~95%',
    label: 'PR Merge Gatekeeper',
    sublabel: 'Of team PR merges',
  },
];

export const quest2Metrics: Quest2MetricRow[] = [
  {
    label: 'Average GPU Load (%)',
    beforeMin: 90,
    beforeMax: 95,
    afterMin: 70,
    afterMax: 80,
    unit: '%',
    lowerIsBetter: true,
    scaleMax: 100,
  },
  {
    label: 'Average Framerate (FPS)',
    beforeMin: 50,
    beforeMax: 50,
    afterMin: 65,
    afterMax: 70,
    unit: 'FPS',
    lowerIsBetter: false,
    scaleMax: 90,
  },
];

export const buildReportData: BuildReportData = {
  provenance: 'repo_verified_buildreport_csv',
  date: '2026-12-22',
  objectCount: 8400,
  cappedTextures: 1253,
  unit: 'MiB',
  totals: {
    sourceAssetsBefore: 642.24,
    sourceAssetsAfter: 516.12,
    sourceAssetsDelta: -126.12,
    sourceAssetsDeltaPct: -19.6,
    texturesAndCubemapsBefore: 563.34,
    texturesAndCubemapsAfter: 437.21,
    texturesAndCubemapsDelta: -126.13,
    texturesAndCubemapsDeltaPct: -22.4,
  },
  topAssetReductions: [
    { asset: 'Sky-map--DAY-.png', type: 'Cubemap', before: 57.0, after: 3.58 },
    { asset: 'Generic_Emissive_01_A.png', type: 'Texture2D', before: 21.33, after: 0.33 },
    { asset: 'Generic_Emissive_04_C.png', type: 'Texture2D', before: 21.33, after: 0.33 },
    { asset: 'Generic_04_C.png', type: 'Texture2D', before: 21.33, after: 1.33 },
    { asset: 'Sky-map--Dark.png', type: 'Cubemap', before: 14.29, after: 3.58 },
  ],
};

export const ownershipMetrics: OwnershipMetric[] = [
  { metric: 'PR Merges (Gatekeeper)', pct: 95, displayPct: '~95%', emphasis: true },
  { metric: 'Total Merge Commits', pct: 73.3 },
  { metric: 'Editor Tooling Commits', pct: 64.5 },
  { metric: 'Docs / Rules / Governance', pct: 61.4 },
  { metric: 'EditMode Test Commits', pct: 59.7 },
  { metric: 'Commits on HEAD (main)', pct: 57.9 },
];

export const caseStudies: CaseStudyEntry[] = [
  {
    id: 'gpu-urp-optimization',
    shortTitle: 'GPU & Build Optimization',
    title: 'Meta Quest 2/3 GPU, URP & Build-Memory Optimization',
    category: 'Rendering & Performance',
    tldrMetric: '90–95% → 70–80% GPU · 50 → 65–70 FPS',
    tldrLine:
      'Removed stereo Opaque/Depth passes, kept worst-case shader costs out of city buildings, and cut 126.12 MiB of assets.',
    problem:
      'On Quest 2/3 (Adreno tile-based GPUs), sampling _CameraOpaqueTexture or Depth Texture triggers a full-screen stereo copy every frame. Combined with SRP Batcher breaks and 642.24 MiB of oversized textures, Quest 2 hovered at 90–95% GPU and ~50 FPS.',
    diagramId: 'tbdr-pipeline',
    diagramCaption:
      'Dropping _CameraOpaqueTexture avoids a full-screen stereo copy on Quest tile memory.',
    implementation: [
      {
        heading: 'Opaque & Depth pass removal',
        bullets: [
          'Rewrote the abduction beam shader with procedural ripples and Fresnel alpha so it no longer needs _CameraOpaqueTexture.',
          'Turned off Opaque Texture, Depth Texture, HDR, and unused lighting passes on the Quest 2/3 URP assets.',
          'Switched explosion erosion VFX from Lit to Unlit and disabled shadow casting.',
        ],
      },
      {
        heading: 'Saying no to house shader hits (NPCs only)',
        bullets: [
          'Rejected a ray-hit color lerp on city buildings: MaterialPropertyBlock breaks SRP Batcher, and cloning materials spikes VRAM and thermals on Quest 2.',
          'Because players fly above open city blocks, large chunks of the map stay visible at once—hitting half the block would tank framerate.',
          'Shipped the same shader on NPCs instead, where active counts stay capped (≤15 per map, usually <10 in view, cleaned up on death).',
        ],
      },
      {
        heading: 'BuildReport texture & asset cleanup (-126.12 MiB)',
        bullets: [
          'Compared 8,400-object Quest BuildReports: total source assets dropped 642.24 → 516.12 MiB (-19.6%) and textures dropped 563.34 → 437.21 MiB (-22.4%).',
          'Capped 1,253 textures to ≤1024 in batch (keeping skybox cubemaps intact) using a custom scene material analyzer.',
        ],
      },
      {
        heading: 'Unity 6 URP setup & Quest 2/3 tiers',
        bullets: [
          'Configured Android Vulkan-only, Linear color, Single-Pass Instanced, Adreno tile discard, ASTC compression, variant stripping, and 1024 baked lightmaps.',
          'Kept URP Compatibility Mode on to fix a backward-look bug that froze Quest 2, warped Quest 3, and turned Editor frames pink.',
          'Added headset detection at startup to load the matching Quest 2 or Quest 3 URP quality asset.',
        ],
      },
    ],
    tables: [
      {
        title: 'SRP Batcher vs. MaterialPropertyBlock strategy',
        columns: ['Strategy', 'Applied on', 'Reason'],
        rows: [
          ['Shared material assets', 'Projectile cores', 'Multi-instance projectiles stay in SRP Batcher.'],
          ['Event-driven material swap', 'Weapon emission states', 'Removes per-frame Get/SetPropertyBlock polling.'],
          ['Lazy clone + cleanup', 'Prop disintegration', 'Avoids leaking clones on intact props.'],
          ['Motion-gated write', 'Dynamic paper props', 'Stops idle per-frame property writes.'],
          ['MPB retained', '6 unique visuals (cockpit, ray, boss, glass, frozen skin)', 'Negligible batch cost; avoids mutating shared assets.'],
          ['Rejected (worst-case)', 'House ray-hit color lerp (NPCs only)', 'MPB/cloning blows Quest 2 batch/VRAM budget across open views; NPCs stay ≤15/map.'],
        ],
      },
      {
        title: 'Quest 2 vs. Quest 3 URP quality tiers',
        columns: ['Setting', 'Quest 2', 'Quest 3'],
        rows: [
          ['MSAA', '2x', '4x'],
          ['Render Scale', '0.75', '0.85'],
          ['Color Grading LUT', '16', '32'],
          ['Additional Light Shadows', 'Off (0)', 'On (1)'],
          ['SH Evaluation Mode', '0', '1'],
          ['Opaque / Depth Texture', 'Off / Off', 'Off / Off'],
        ],
      },
    ],
    tradeoffs: [
      'Swapped real screen-space refraction in the abduction beam for stylized Fresnel waves to drop a full-screen stereo copy every frame.',
      'Judged the building hit shader by worst-case open-city views instead of best-case tests, and limited it to NPCs.',
    ],
  },
  {
    id: 'additive-baked-lighting',
    shortTitle: 'Additive Baked Lighting',
    title: 'Additive Multi-Time-of-Day Baked Lighting Pipeline',
    category: 'Lighting & Build Architecture',
    tldrMetric: '1 Geometry Scene · 4 Baked Moods · 28 Tests',
    tldrLine:
      'Ported an old Unity 2022 Lightmap Switcher to Unity 6 URP to run 4 baked times of day on one city scene.',
    referenceLinks: [
      {
        label: 'Unity 6 Agnostic UPM Package (GitHub) ↗',
        url: 'https://github.com/Ulysses-Alv/unity-lightmap-switcher',
        primary: true,
      },
      {
        label: 'Original Unity 2022 Base Repo (GitHub) ↗',
        url: 'https://github.com/laurenth-personal/lightmap-switching-tool',
      },
    ],
    problem:
      'Unity ties baked lightmaps 1:1 to a scene, which normally means duplicating the whole city 4 times and keeping them in sync. The original 2022 open-source tool did not support Unity 6 URP, additive LightProbes retetrahedralization, or sibling objects with the same name.',
    diagramId: 'additive-lighting-pipeline',
    diagramCaption:
      'Load lighting scene async, rebind lightmaps, swap day/night emissives in 32-node chunks, rebuild probes, then fade in.',
    implementation: [
      {
        heading: 'Unity 6 URP port & scene split',
        bullets: [
          'Ported the Unity 2022 switcher to Unity 6000 LTS URP and later extracted it as a standalone UPM package.',
          'Split one shared city geometry scene from 4 small additive lighting scenes (Morning 8 AM, Afternoon 5 PM, Evening 8 PM, Night 11 PM).',
        ],
      },
      {
        heading: 'Same-name siblings & additive probes',
        bullets: [
          'Added #index path suffixes so siblings sharing the same name still rebind the exact lightmapIndex and lightmapScaleOffset.',
          'Loads lighting scenes via SceneManager.LoadSceneAsync, sets them active, waits one frame, and calls LightProbes.Tetrahedralize().',
        ],
      },
      {
        heading: 'Chunked swaps, recovery & tests',
        bullets: [
          'Swaps day/night emissive materials using an iterative Stack<Transform> that yields every 32 nodes, with Editor prefab rollback on save or cancel.',
          'Added auto-repair for broken lighting-data links, synced loading fades and enemy aggro, and covered the pipeline with 28 EditMode tests (5 suites).',
        ],
      },
    ],
    tradeoffs: [
      'Baking in a separate lighting scene adds one step when city geometry changes, but removes 4x scene duplication.',
      'Yielding every 32 nodes makes loading fades a bit longer in exchange for zero frame hitches in VR.',
    ],
  },
  {
    id: 'procedural-urp-shaders',
    shortTitle: 'Unlit & Procedural Shaders',
    title: 'Mobile-First Unlit & Procedural URP Shaders',
    category: 'HLSL & Shader Engineering',
    tldrMetric: 'Vertex Offloading · Baked-GI Unlit · Zero-Tex HLSL',
    tldrLine:
      'Replaced Lit PBR materials and C#-animated props with Unlit Shader Graphs and zero-texture HLSL.',
    problem:
      'Quest GPUs choke fast on Lit fragment cost and C# update loops on background props. Props and VFX needed to read clearly in VR while staying opaque and cheap to batch.',
    implementation: [
      {
        heading: 'Vertex-driven environment shaders',
        bullets: [
          'Animated billboards: opaque Unlit 1-tap shader that picks atlas frames in the vertex shader—no C# scripts needed.',
          'Holiday lights: two opaque Unlit shaders replacing real-time lights and coroutines; street lights step UVs in 2 vertex taps.',
        ],
      },
      {
        heading: 'Baked-GI snow shader',
        bullets: [
          'Opaque Unlit + BakedGI shader that keeps Quest lightmaps and blends snow on upward-facing surfaces with a small procedural mask.',
          'Uses compile-time keywords to skip unused texture taps, with a simple preview fallback so materials stay readable in the Editor.',
        ],
      },
      {
        heading: 'Zero-texture HLSL VFX',
        bullets: [
          'Slime Blob: volume-preserving rsqrt flight stretch, dual-plane wall/floor squash, derivative Fresnel normals, and padded frustum bounds.',
          'Map Boundary Grid: world-meter grid using transform columns with fwidth() anti-aliasing evaluated before clip().',
        ],
      },
    ],
    highlightsTitle: 'Additional procedural shaders',
    highlights: [
      {
        name: 'Cockpit slime smear',
        summary: 'Zero-texture visor splatter projecting world hits onto the flattest local mesh axis with inward offset.',
      },
      {
        name: 'Abduction ray reveal',
        summary: 'Two-pass additive beam (core + extruded glow) with DOTween object-space reveal wipe.',
      },
      {
        name: 'Boss roar shockwave',
        summary: 'Vertex value-noise height waves with radial/lifetime fade and a custom material inspector.',
      },
    ],
    mediaGalleryTitle: 'In-game shader visuals & breakdowns',
    mediaGallery: [
      {
        shaderName: 'Animated Billboards',
        subtitle: 'Vertex-offloaded 1-tap Unlit atlas',
        slots: [
          { caption: 'In-game animated billboard loop', formatHint: 'GIF / MP4' },
        ],
      },
      {
        shaderName: 'Holiday Lights',
        subtitle: 'Two opaque Unlit shaders · 2-tap street UV stepping',
        slots: [
          { caption: 'Street lights vertex UV stepping', formatHint: 'GIF / MP4' },
          { caption: 'Props emissive cycle without real-time lights', formatHint: 'PNG / GIF' },
        ],
      },
      {
        shaderName: 'Baked-GI Snow Shader',
        subtitle: 'Opaque Unlit + BakedGI procedural world-up snow mask',
        slots: [
          { caption: 'In-game snow accumulation on Quest lightmaps', formatHint: 'PNG / GIF' },
          { caption: 'Procedural world-up snow mask / Editor preview', formatHint: 'PNG' },
        ],
      },
      {
        shaderName: 'Slime Blob',
        subtitle: 'Zero-texture stereo HLSL · rsqrt stretch & dual-plane squash',
        slots: [
          { caption: 'Volume-preserving flight stretch', formatHint: 'GIF / MP4' },
          { caption: 'Dual-plane wall & floor impact squash', formatHint: 'GIF / MP4' },
        ],
      },
      {
        shaderName: 'Map Boundary Grid',
        subtitle: 'World-meter fwidth() anti-aliased proximity grid',
        slots: [
          { caption: 'Proximity fade & anti-aliased grid edge', formatHint: 'GIF / MP4' },
        ],
      },
      {
        shaderName: 'Cockpit Slime Smear',
        subtitle: 'Zero-texture visor splatter projected on local mesh axis',
        slots: [
          { caption: 'In-cockpit visor splatter effect', formatHint: 'PNG / GIF' },
        ],
      },
      {
        shaderName: 'Abduction Ray Reveal',
        subtitle: 'Two-pass additive beam + DOTween object-space wipe',
        slots: [
          { caption: 'Beam reveal wipe animation', formatHint: 'GIF / MP4' },
          { caption: 'Active two-pass core + extruded glow', formatHint: 'PNG / GIF' },
        ],
      },
      {
        shaderName: 'Boss Roar Shockwave',
        subtitle: 'Vertex value-noise height waves & radial fade',
        slots: [
          { caption: 'Boss roar shockwave pulse in-game', formatHint: 'GIF / MP4' },
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Dual-Plane Impact Deformation & Volume-Preserving Stretch',
        subsystem: 'Slime Blob System · Vertex Deformation',
        language: 'HLSL',
        note: 'Vertex shader excerpt handling wall+floor corner squash and flight elongation with zero texture reads.',
        code: `float3 SlimeApplyPlane(float3 p, float3 planePoint, float3 planeN, float squash, float spread, float minHeight)
{
    float squashAmt = max(squash, 0.0);
    float squash01 = saturate(squashAmt);
    if (squash01 <= 1e-4)
        return p;

    float nLenSq = max(dot(planeN, planeN), 1e-8);
    float3 n = planeN * rsqrt(nLenSq);
    float3 toP = p - planePoint;
    float d = dot(toP, n);
    float3 tangent = toP - n * d;

    float extra = max(squashAmt - 1.0, 0.0);
    float heightScale = lerp(1.0, minHeight, squash01);
    heightScale *= 1.0 - saturate(extra * 2.0) * 0.35;
    float spreadScale = lerp(1.0, max(spread, 1.0), squash01);

    float dClamped = max(d, 0.0);
    float dNew = lerp(d, dClamped * heightScale, squash01);
    return planePoint + n * dNew + tangent * spreadScale;
}

// Volume-preserving velocity stretch
float stretch = stretchAmount * saturate(speed * stretchFromSpeed) * fly;
float alongScale = 1.0 + stretch;
float radialScale = rsqrt(max(alongScale, 1e-4));
float3 deformed = centerWS + vdir * (along * alongScale) + radial * radialScale;`,
      },
      {
        title: 'Pre-Clip fwidth Anti-Aliased World-Meter Grid',
        subsystem: 'Map Boundary Grid Shader · Fragment Pass',
        language: 'HLSL',
        note: 'Evaluates screen-space derivatives before clip() to keep edge anti-aliasing clean across fade boundaries.',
        code: `float MapBoundaryGridMask(float2 surfaceMeters)
{
    float cell = max(_CellSize, 1e-4);
    float2 cellUv = surfaceMeters / cell;
    float2 distanceToLine = min(frac(cellUv), 1.0 - frac(cellUv)) * cell;
    float halfWidth = max(_LineThickness, 0.0) * 0.5;
    float2 aaWidth = max(fwidth(surfaceMeters), 1e-3);
    float2 gridLine = 1.0 - smoothstep(halfWidth, halfWidth + aaWidth, distanceToLine);
    return max(gridLine.x, gridLine.y);
}

half4 frag(Varyings IN) : SV_Target
{
    UNITY_SETUP_INSTANCE_ID(IN);
    UNITY_SETUP_STEREO_EYE_INDEX_POST_VERTEX(IN);

    // Derivatives before clip, so the grid antialias stays valid on the fade edge.
    float2 surfaceMeters = MapBoundarySurfaceMeters(IN.positionOS, IN.normalOS);
    float grid = MapBoundaryGridMask(surfaceMeters);
    float proximity = MapBoundaryProximity(IN.positionWS);
    clip(proximity - 1e-4);
    half4 color = (half4)_GridColor;
    return half4(color.rgb, color.a * (half)grid * (half)proximity);
}`,
      },
    ],
    tradeoffs: [
      'Vertex-stage animation uses uniform timing per object, which is a fair trade on fillrate-bound Quest city blocks.',
    ],
  },
  {
    id: 'mission-engine-testing',
    shortTitle: 'Mission, UI & Tests',
    title: 'Extensible 5-Mode Mission Engine, Decoupled UI & 697-Test Core',
    category: 'Architecture & Testing',
    tldrMetric: '5 VR Modes · 697 Tests · UXML/IMGUI',
    tldrLine:
      'Zenject 5-mode mission setup, UXML/IMGUI UI, pure-C# game rules, and 697 EditMode NUnit tests.',
    problem:
      'The game grew from one capture loop into 5 modes sharing HUD, saves, analytics, and leaderboards. Deploying to Quest takes minutes per build, so core rules needed fast Editor tests and PC playtest support.',
    diagramId: 'zenject-mission-core',
    diagramCaption:
      'Two-stage Zenject installers plug each game mode and its objectives into the shared event bus.',
    implementation: [
      {
        heading: '5-mode mission setup',
        bullets: [
          'Pluggable Zenject installers and serialized objectives drive 5 modes (Normal, DestructionBonus, Boss, GiftDrop, Torture).',
          'Win/loss flow saves player progression before firing UI events so a broken UI listener never loses rewards.',
          'Clean interfaces between rules, modes, and UI made adding new modes safe without touching old ones.',
        ],
      },
      {
        heading: 'Menu flow & UI',
        bullets: [
          'Built the menu flow, screen layout, and reusable container controllers (art/sprites made separately).',
          'Used UXML (UI Toolkit) for structured UI and IMGUI for custom Editor tools and runtime debug panels.',
        ],
      },
      {
        heading: 'Headset-free playtest',
        bullets: [
          'Built a PC Editor playtest mode with debug hotkeys so we could test missions and balance without deploying to a Quest every change.',
        ],
      },
    ],
    tables: [
      {
        title: 'Pure C# Core Modules (Selected)',
        columns: ['Module', 'What it handles'],
        rows: [
          ['Defense Pack Policy', 'Ray-circle and rotated-rectangle exit math for riot defense leashes'],
          ['Station Defense Rules', 'State machine scaling portal waves from station HP and siege time'],
          ['Tactical Blink Picker', 'Scores teleport points on an anchor ring with fallback selection'],
          ['Riot Approach Policy', 'Riot squad target approach and spacing rules'],
          ['Ray Input Arbiter', 'Resolves which VR trigger owns the ray (Abduct vs. Destroy)'],
          ['Deferred Active State', 'Generation counter stopping async show/hide race conditions'],
          ['NPC Freeze Meter', 'Struct state machine tracking chill slow vs. fully frozen NPCs'],
          ['Minimap Projection', 'Clamps off-screen targets to the minimap edge while keeping bearing'],
          ['Abduction Hose Aim Solver', 'Splits tip aim error across 4 bones without twist'],
          ['Boss Ballistics Solver', 'Fixed-speed low-arc launch angle with 2-pass moving-target lead'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Analytical Rotated-Rectangle Slab Exit Math',
        subsystem: 'Defense Pack Policy · Leash Geometry',
        language: 'C#',
        note: 'Engine-free geometry routine tested directly in EditMode NUnit without scene loads.',
        code: `private static Vector3 RectangleExit(DefenseSector sector, Vector3 origin, Vector3 target)
{
    Vector3 localOrigin = FlatOffset(sector.Center, sector.Yaw, origin);
    Vector3 localTarget = FlatOffset(sector.Center, sector.Yaw, target);
    Vector3 delta = localTarget - localOrigin;
    HalfExtents(sector.RectangleSize, out float halfWidth, out float halfDepth);

    float tHit = float.PositiveInfinity;
    ConsiderSlab(delta.x, localOrigin.x, halfWidth, localOrigin.z, delta.z, halfDepth, ref tHit);
    ConsiderSlab(delta.z, localOrigin.z, halfDepth, localOrigin.x, delta.x, halfWidth, ref tHit);
    if (float.IsPositiveInfinity(tHit) || tHit > 1f)
        return target;

    var local = localOrigin + delta * tHit;
    local.y = 0f;
    return FromLocal(sector.Center, sector.Yaw, local, origin.y);
}`,
      },
    ],
    tradeoffs: [
      'Kept one explicit 4-mode switch in CaptureWinInstaller and shared fields on LevelObjectives so existing ScriptableObject assets did not break.',
      'Used simple direct hooks for Torture and GiftDrop instead of over-engineering extra abstractions.',
    ],
  },
  {
    id: 'procedural-city-postmortem',
    shortTitle: 'Procedural City Postmortem',
    title: 'Retired Prototype Postmortem: Async Procedural City Generator',
    category: 'Architecture Postmortem',
    tldrMetric: 'CullingGroup + DrawMeshInstanced → Pivot',
    tldrLine:
      'Built an async procedural city generator (CullingGroup + DrawMeshInstanced), then retired it for handcrafted baked scenes.',
    problem:
      'Early on we tried generating full destructible cities from a seed, but procedural meshes hit a low-poly visual ceiling far below what the game needed—so we pivoted to authored, lightmapped scenes.',
    diagramId: 'procedural-city-pipeline',
    diagramCaption:
      'Archived procedural pipeline replaced by static baked scenes.',
    implementation: [
      {
        heading: 'Background generation & meshing',
        bullets: [
          'Seeded Task.Run map generator (526 LOC) using FastNoiseLite, rule passes, and frame-budgeted spawning.',
          'Built a runtime texture atlas with 2px padding (241 LOC), 2×2 greedy chunk mesher (394 LOC), and async NavMesh builder (92 LOC).',
        ],
      },
      {
        heading: 'LODs & GPU instancing',
        bullets: [
          '3-band CullingGroup manager (326 LOC, 200/400/600 units) with O(1) swap-and-pop removal.',
          'Pooled 1,023-instance DrawMeshInstanced batcher (147 LOC) that drops individual buildings out of the batch when abducted.',
        ],
      },
    ],
    tables: [
      {
        title: 'Why we retired it',
        columns: ['Area', 'Procedural + DrawMeshInstanced', 'Authored city (Map 1)'],
        rows: [
          ['Static baked lightmaps', 'Requires custom lightmap-ST MPB plumbing', 'Works out of the box'],
          ['Static occlusion culling', 'Not supported on dynamic instanced batches', 'Full baked PVS occlusion'],
          ['Level pacing', 'Harder to stage encounters and sightlines', 'Handcrafted arenas and flow'],
          ['Quest 2 visual quality', 'Dynamic lighting costs more for worse look', 'Better look at lower GPU cost'],
        ],
      },
    ],
    tradeoffs: [
      'Prototype debt: partial batches under 1,023 allocated Matrix4x4 arrays, and house/tree teardown stayed unfinished.',
      'Deleting 88 files (-7,813 lines) early unlocked baked GI and static occlusion culling instead of dragging dead tech forward.',
    ],
  },
  {
    id: 'vr-rigging-boss-pacing',
    shortTitle: 'VR Rigging, Boss & Pacing',
    title: 'Hard VR Engineering, Procedural Animation, Boss AI & Frame-Pacing',
    category: 'Gameplay & Runtime Systems',
    tldrMetric: 'Playables IK · 12-Part Boss · 90/20 Hz HUD',
    tldrLine:
      'Playables abduction hose IK, 12-part quadruped Boss with intercept ballistics, and Quest frame-hitch fixes.',
    problem:
      'In standalone VR you feel every 1-frame IK lag, shader-compile hitch, ragdoll explosion, and cockpit control flip. These systems needed same-frame animation jobs, predictable math, and startup shader warmup.',
    implementation: [
      {
        heading: 'Playables abduction hose rig',
        bullets: [
          'Wrote a custom IWeightedAnimationJob (154 LOC) that bends 4 hose bones inside AnimationStream on the same frame—eliminating 1-frame chase jitter.',
          'Added a twist-free tip aim solver (145 LOC) and a live Catmull-Rom swallow path synced to the eating clip.',
          'Aiming uses headset raycasts on Quest and mouse delta in PC Editor playtest.',
        ],
      },
      {
        heading: 'Boss AI & quadruped leg IK',
        bullets: [
          'BossMediator (1,135 LOC) coordinates 12 boss subsystems and clones ScriptableObject state at runtime so Play Mode never dirties assets.',
          'Analytical low-arc ballistics solver (150 LOC) boosts launch speed when out of range and leads moving targets in 2 passes.',
          'NonAlloc leg IK for quadrupeds and companions with state-gated rig weights and clamped slope tilt.',
        ],
      },
      {
        heading: 'Fixing Quest hitches',
        bullets: [
          'Added a startup 16×16 offscreen render pass to warm up explosion shaders before the first building blows up, then frees the camera and RT.',
          'Capped spawns to 3 actors/frame, pre-warmed pools (avoiding Unity’s 1-instance ObjectPool behavior), and deduplicated 128-hit NonAlloc SphereCasts.',
          'Avoided LINQ in hot paths (8/651 scripts), split minimap updates (90 Hz ship / 20 Hz blips), and damped ragdoll joints during abduction.',
        ],
      },
      {
        heading: 'XRI cockpit controls',
        bullets: [
          'Added axis guards and PlayMode tests to stop 180° Atan2 flips on the boost lever, plus 1D rail sliders and grab-reach filtering.',
          'Disabled Quest Link fallbacks on Android APK builds so device builds never hit PC-only code paths.',
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Playables-Native AnimationStream Bend Job',
        subsystem: 'Abduction Hose Rig · Animation Stream Job',
        language: 'C#',
        note: 'Applies aim deltas directly onto the clip pose in the same animation frame — zero lag-chase oscillation.',
        code: `public void ProcessAnimation(AnimationStream stream)
{
    float weight = jobWeight.Get(stream);
    Apply(stream, bone0, pitch0, yaw0, weight);
    Apply(stream, bone1, pitch1, yaw1, weight);
    Apply(stream, bone2, pitch2, yaw2, weight);
    Apply(stream, bone3, pitch3, yaw3, weight);
}

private static void Apply(
    AnimationStream stream,
    ReadWriteTransformHandle bone,
    FloatProperty pitch,
    FloatProperty yaw,
    float weight)
{
    bone.GetLocalTRS(stream, out Vector3 position, out Quaternion rotation, out Vector3 scale);
    Quaternion bent = TubeTipAimSolver.ApplyLocalBend(rotation, yaw.Get(stream), pitch.Get(stream), weight);
    bone.SetLocalTRS(stream, position, bent, scale);
}`,
      },
      {
        title: 'Analytical Low-Arc Ballistics & 2-Pass Intercept',
        subsystem: 'Boss Ballistics · Low-Arc Intercept',
        language: 'C#',
        note: 'Automatically boosts to minimum-energy velocity when target distance exceeds fixed-speed reach.',
        code: `float v = Mathf.Max(0.01f, speed);
float v2 = v * v;
float gx = g * x;
float disc = v2 * v2 - g * (g * x * x + 2f * y * v2);

if (disc < 0f)
{
    float hypot = Mathf.Sqrt(x * x + y * y);
    v2 = Mathf.Max(0.0001f, g * (y + hypot));
    v = Mathf.Sqrt(v2);
    disc = Mathf.Max(0f, v2 * v2 - g * (g * x * x + 2f * y * v2));
}

float tanTheta = (v2 - Mathf.Sqrt(disc)) / gx;
float theta = Mathf.Atan(tanTheta);

public static Vector3 PredictIntercept(
    Vector3 origin, Vector3 position, Vector3 velocity, float speed, float gravity)
{
    Vector3 predicted = position;
    for (int i = 0; i < 2; i++)
    {
        var launch = Evaluate(origin, predicted, speed, gravity);
        float t = launch.IsValid ? launch.FlightTime : 0f;
        predicted = position + velocity * t;
    }
    return predicted;
}`,
      },
      {
        title: 'Offscreen 16×16 RT Explosion Shader Warmup',
        subsystem: 'Explosion Pool · Startup Shader Warmup',
        language: 'C#',
        note: 'Forces GPU PSO compilation at startup before the first building explodes, then immediately releases camera and RT.',
        code: `_warmupTexture = new RenderTexture(16, 16, 16);
_warmupCamera = new GameObject("ExplosionPoolWarmupCamera");
_warmupCamera.transform.SetParent(transform, false);
_warmupCamera.transform.position = new Vector3(0f, -100000f, 0f);

var camera = _warmupCamera.AddComponent<Camera>();
camera.enabled = false;
camera.targetTexture = _warmupTexture;
camera.forceIntoRenderTexture = true;
camera.clearFlags = CameraClearFlags.SolidColor;
camera.backgroundColor = Color.black;
camera.cullingMask = ~0;
camera.nearClipPlane = 0.01f;
camera.farClipPlane = 20f;
camera.fieldOfView = 60f;
camera.allowHDR = false;
camera.allowMSAA = false;
camera.useOcclusionCulling = false;`,
      },
    ],
    tradeoffs: [
      'Kept BossMediator as a single bridge between boss parts and AIManager to avoid circular Zenject bindings.',
      'Updating minimap icons at 20 Hz while keeping the player arrow at 72–90 Hz cuts UI work with no visible stutter.',
    ],
  },
  {
    id: 'online-tooling-leadership',
    shortTitle: 'Online, Tooling & Leadership',
    title: "Offline-First Quest Online Systems, Editor Tooling & Leadership",
    category: 'Platform, Tooling & Ownership',
    tldrMetric: '~95% PR Merges · Offline Sync · Editor Tooling',
    tldrLine:
      'Offline-safe Quest analytics and Meta sync, custom Unity Editor tools, ~95% PR reviews, and practical AI guidelines.',
    problem:
      'Quest headsets lose Wi-Fi, sleep mid-run, and get killed by the OS in the background. On the team side (~9 people plus AI tools), we needed Editor tools for repetitive asset work and clear PR rules so bad changes did not slip into Quest builds.',
    diagramId: 'offline-first-sync',
    diagramCaption:
      'Save locally first, buffer events offline, read remote state before writing, and merge leaderboard scores safely.',
    implementation: [
      {
        heading: 'Offline-safe analytics & Meta sync',
        bullets: [
          'UGS Analytics: 2–60s retry backoff, 64-event pre-init buffer, pause-safe timers, crash recovery, and a pre-build cloud-ID check.',
          'Meta Achievements & 12 Leaderboards: local-first saves, locked sync queue, max(local, remote) merges, and offline mocks for Editor testing.',
        ],
      },
      {
        heading: 'Balance probe & Editor tools',
        bullets: [
          'Built a 10x Combat-Balance Probe that runs an invulnerable NonAlloc autopilot and exports a Markdown report.',
          'Built Unity Editor tools for the team: virtualized scene material analyzer (1,860 LOC), batch texture capper (1,253 textures), prefab builders, and live debuggers.',
        ],
      },
      {
        heading: 'PR reviews & CI',
        bullets: [
          'Reviewed and merged ~95% of team PRs, 73.3% of merge commits, and 57.9% of commits on main.',
          'Kept PRs under ~500 C# lines with scene/prefab YAML summaries, stacked PR order, and a rule against runtime scripts that build prefabs.',
          'Maintained the headless Linux Unity 6 setup and GameCI Android APK pipeline.',
        ],
      },
      {
        heading: 'Working with AI tools on a real Unity project',
        bullets: [
          'Kept core architecture, saves, and gameplay rules human-owned; delegated repetitive tasks and scoped mission content.',
          'Wrote repo guidelines to keep scenes WYSIWYG and catch common AI habits (overusing statics/Singletons, parallel systems, mixed comment languages).',
          'Performance reviews stayed 100% manual: AI happily builds working features that drop Quest 2 below 45 FPS.',
          'Tried multi-agent SDD tooling first, then switched to simpler Plan + Build workflows once coordination overhead stopped paying off.',
        ],
      },
    ],
    tables: [
      {
        title: 'Custom Unity Editor tooling suite',
        columns: ['Cluster', 'Capabilities'],
        rows: [
          ['GPU & texture auditing', 'Virtualized material analyzer (1,860 LOC), batch texture capper (1,253 textures), bulk replacer, LOD helper'],
          ['Prefab factories & migrations', 'Preview prefab builder, collider upgrader, freeze-visual assigner with YAML rollback, CLI migration, onboarding builder (1,655 LOC)'],
          ['Designer authoring UIs', 'Tabbed objectives editor (942 LOC), tool/level config editors, minimap icon catalog'],
          ['Headset-free live debuggers', 'Boss debugger (851 LOC · 14 gizmos), tutorial tooltip debugger (791 LOC), save inspector (479 LOC)'],
          ['CI/CD validation', 'Analytics cloud-link pre-build validator, headless Android CI entry point'],
        ],
      },
    ],
    tradeoffs: [
      'Capping PRs at ~500 C# lines and requiring YAML summaries adds a bit of friction, but makes reviewing AI-assisted PRs much faster and safer.',
      'Dropping heavy multi-agent orchestration for simple Plan + Build worked better—clear rules beat complex agent setups.',
    ],
  },
];
