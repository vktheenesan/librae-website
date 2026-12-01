# LIBRAE AI LABS — MASTER CREATIVE ASSET REGISTER
**Version:** 1.0.0 (Transformation Staging)  
**Primary Repository:** `librae-website`  
**Media Target Directory:** `public/media/cinematic/`  
**Contact:** `theenesanvk@librae.work`

---

## Technical Specifications for Management Asset Delivery

All video and cinemagraph assets delivered by Management must meet the following technical criteria:
- **Primary Formats:** WebM (VP9 / AV1) + MP4 (H.264 profile high, `crf=24`, `-movflags +faststart`).
- **Audio:** None (`-an`). All looping assets must have zero audio track.
- **Still Fallbacks:** Matching `.webp` and `.jpg` (quality 85, under 250 KB) for low-power mobile & reduced-motion preferences.
- **Resolution:** 1920×1080 (1080p Full HD) or 2560×1440 (2K). High aspect ratio 16:9 for desktops; safe crop area centered for mobile (9:16 vertical windowing).
- **Target File Size:** Under 2.5 MB per video loop (4 to 8 seconds seamless loop).
- **Safe Text Areas:** Left 45% or bottom 40% with subdued luminance / negative space to ensure white and metallic gold typography passes WCAG 2.1 AAA contrast.

---

## Asset Register & Generation Prompts

### 00. Global Homepage Hero
- **File Name:** `hero-earth-horizon.mp4` / `hero-earth-horizon.webm` (Still: `hero-earth-horizon.webp`)
- **Technology / Area:** Corporate Brand Horizon
- **Intended Placement:** `librae.work/` (Top Hero Section)
- **Scene Description:** Cinematic view of planet Earth seen from low-Earth orbit. Sunlight slowly emerges over the curved horizon, illuminating the thin sapphire-blue atmospheric rim, gradual transition from cosmic night with city lights into brilliant orbital dawn.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080 / 2560×1440
- **Composition:** Horizon positioned along the lower third curving upward to the right. Left upper quadrant remains deep velvet cosmic space for crisp headline overlay.
- **Lighting:** Golden solar emergence flare along the limb of Earth, deep indigo atmosphere, pinpoint stars.
- **Color Palette:** Deep navy `#000A1A`, sapphire blue `#004080`, radiant gold `#D4AF37`, pure white atmosphere rim `#E0F2FE`.
- **Motion Direction:** Slow, majestic orbital tracking drift from left to right. Cloud layers gently rotate. Sun crests the horizon over an 8-second seamless loop.
- **Image Generation Prompt (Midjourney / Flux):**
  > `Cinematic wide-angle view of Earth from low orbit, sunlight slowly cresting the planet's atmospheric curved limb, ultra-realistic blue atmospheric glow, subtle continent city lights fading in dawn, deep cosmic velvet space on upper left, Hasselblad photography, 8k resolution, IMAX cinematic still, photorealistic, subtle film grain --ar 16:9 --style raw`
- **Video Generation Prompt (Runway Gen-3 / Luma Dream Machine / Kling):**
  > `Slow orbital glide around planet Earth from space, glowing golden sun slowly peeking over the atmospheric curved edge, thin blue atmosphere glowing softly, gentle movement of clouds below, seamless 8-second loop, high-end IMAX documentary motion, no camera shake`

---

### 01. LATO — Librae Threat Observatory
- **File Name:** `tech-01-lato.mp4` / `tech-01-lato.webm` (Still: `tech-01-lato.webp`)
- **Technology / Area:** Cyber Intelligence
- **Intended Placement:** `librae.work/` & `librae.work/lato`
- **Scene Description:** Earth at night transitioning into a dark, elegant global radar observation grid. Moving light pulses represent monitored network signals, converging into structured defensive intelligence streams over critical infrastructure.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Asymmetric global telemetry map with central focus on data observation nodes and deep dark space on the left.
- **Lighting:** Low-key dark mode with emerald green `#10B981` and cyan `#06B6D4` vector trails against obsidian `#030712`.
- **Motion Direction:** Subtle pulsing of radar sweep, telemetry packets traveling along fiber lines, transforming chaotic noise into clean geometric order.
- **Image Generation Prompt:**
  > `Cinematic dark-mode cyber threat observatory, minimalist global telemetry map, glowing subtle cyan and emerald vector data streams connecting over dark continents, clean institutional design, sophisticated Palantir-level intelligence display, photorealistic, 8k --ar 16:9`
- **Video Generation Prompt:**
  > `Dark global map with subtle light pulses traveling smoothly across network pathways, radar sweep illuminating clean telemetry signals, seamless 6-second ambient loop, smooth motion graphics, cinematic elegance`

---

### 02. LIA — Librae Immune Agency
- **File Name:** `tech-02-lia.mp4` / `tech-02-lia.webm` (Still: `tech-02-lia.webp`)
- **Technology / Area:** AI Execution Security
- **Intended Placement:** `librae.work/` & `librae.work/lia`
- **Scene Description:** An illuminated crystalline security gate intercepting an erratic red instruction wave and converting it into a stable, harmonic green defensive shield.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Central gatekeeper barrier at 60% mark; left area reserved for simulation text and UI controls.
- **Lighting:** Crisp neon amber `#F59E0B` to emerald `#10B981` transition, volumetric glow, obsidian backdrop.
- **Motion Direction:** An unauthorized digital impulse strikes an invisible mathematical boundary; ripples propagate and dissolve safely.
- **Image Generation Prompt:**
  > `Cinematic high-tech digital firewall barrier, glowing translucent emerald hexagonal lattice deflecting an erratic red pulse into calm green light, dark background, futuristic security architecture, sleek, industrial tech, 8k, photorealistic --ar 16:9`
- **Video Generation Prompt:**
  > `Slow motion digital barrier intercepting a red electrical pulse, glowing emerald lattice absorbs the impact smoothly and disperses into calm particles, seamless 6-second loop, crisp motion`

---

### 03. LEI — Librae Edge Intelligence
- **File Name:** `tech-03-lei.mp4` / `tech-03-lei.webm` (Still: `tech-03-lei.webp`)
- **Technology / Area:** Embedded & Machine Intelligence
- **Intended Placement:** `librae.work/` & `librae.work/lei`
- **Scene Description:** Extreme macro shot of an advanced edge silicon microprocessor embedded inside an autonomous robot chassis, computing spatial pathways locally with instant gold light pulses.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Microprocessor angled on right third, showing high-precision die details and thermal dissipation casing; left side open for copy.
- **Lighting:** Cold titanium lighting with warm internal gold/green silicon trace illuminations.
- **Color Palette:** Matte black `#0A0F1D`, brushed titanium `#64748B`, gold silicon `#D4AF37`.
- **Motion Direction:** Camera slowly pulls back in macro perspective as internal logic gates pulse with low-frequency energy.
- **Image Generation Prompt:**
  > `Macro photography of a custom high-performance edge AI microprocessor mounted on an aerospace autonomous drone motherboard, glowing golden circuit pathways, matte black silicon die, ultra-sharp industrial design, cinematic studio lighting, 8k --ar 16:9`
- **Video Generation Prompt:**
  > `Slow macro cinematic tracking shot across an advanced edge compute chip, subtle golden and emerald logic pulses traveling across circuit traces, seamless 6-second loop, 4k photorealistic`

---

### 04. Synapse — Machine-to-Machine Intelligence
- **File Name:** `tech-04-synapse.mp4` / `tech-04-synapse.webm` (Still: `tech-04-synapse.webp`)
- **Technology / Area:** Swarm & Distributed Coordination
- **Intended Placement:** `librae.work/` & `librae.work/synapse`
- **Scene Description:** A fleet of autonomous drones gliding in flawless coordinated formation across dusk skies, linked by thin, minimal spatial light vectors instead of heavy radio chatter.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Fleet ascending gracefully from right to top-left against a dusk sky gradient.
- **Lighting:** Golden hour twilight with faint geometric telemetry links between drones.
- **Motion Direction:** Seamless formation flight, smooth aerodynamic gliding with subtle banking.
- **Image Generation Prompt:**
  > `Cinematic dusk photograph of autonomous sleek drone fleet flying in geometric formation over rolling hills, subtle glowing spatial alignment lines between drones, twilight sky with purple and gold tones, ultra-realistic aerospace engineering --ar 16:9`
- **Video Generation Prompt:**
  > `Coordinated drone fleet flying smoothly in tight formation through twilight sky, subtle light vectors aligning their flight paths, camera tracking alongside, seamless 6-second loop`

---

### 05. Librae Computer — Advanced Computing
- **File Name:** `tech-05-computer.mp4` / `tech-05-computer.webm` (Still: `tech-05-computer.webp`)
- **Technology / Area:** In-Memory Computing & Ternary Architecture
- **Intended Placement:** `librae.work/` & `librae.work/computer`
- **Scene Description:** An exploded 3D cinematic architectural rendering of a compute-in-memory crystalline silicon stack, demonstrating data being processed right where memory cells reside.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Vertically layered semiconductor lattice centered slightly to the right.
- **Lighting:** Deep ultraviolet background with amber and golden data currents flowing vertically between 3D memory layers.
- **Image Generation Prompt:**
  > `3D architectural cutaway of next-generation processing-in-memory semiconductor wafer, crystalline stacked dies with vertical gold interconnect vias, clean dark room lighting, macro industrial photography, 8k --ar 16:9`
- **Video Generation Prompt:**
  > `Slow rotational view of a 3D stacked semiconductor wafer, light pulses moving directly inside memory layers without leaving the die, seamless 6-second loop`

---

### 06. TARA — Financial Infrastructure
- **File Name:** `tech-06-tara.mp4` / `tech-06-tara.webm` (Still: `tech-06-tara.webp`)
- **Technology / Area:** Cross-Border Sovereign Settlement
- **Intended Placement:** `librae.work/` & `librae.work/tara`
- **Scene Description:** Two global financial skylines (e.g. Singapore/London/Dubai) connected by an ultra-fast, luminous golden settlement corridor passing through verified mathematical checkpoints.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Curved horizon linking two cityscapes across a dark ocean; golden beam of light carrying ledger verification blocks.
- **Image Generation Prompt:**
  > `Cinematic night shot of international modern financial skylines connected across dark waters by an illuminated golden data corridor, mathematical verification rings glowing along the path, sophisticated fintech aesthetic --ar 16:9`
- **Video Generation Prompt:**
  > `Golden light pulse traveling along a global financial corridor through glowing verification gates, seamless 6-second loop, elegant cinematic speed`

---

### 07. CAHAYA & LENUDA — Land & Environmental Intelligence
- **File Name:** `tech-07-cahaya-lenuda.mp4` / `tech-07-cahaya-lenuda.webm` (Still: `tech-07-cahaya-lenuda.webp`)
- **Technology / Area:** Satellite & Environmental Observation
- **Intended Placement:** `librae.work/` & `librae.work/cahaya` & `librae.work/lenuda`
- **Scene Description:** Smooth descent from orbital multispectral satellite view into lush Southeast Asian tropical rainforest canopy and agricultural estates, revealing dynamic NDVI vegetation health heatmaps and topographic contour vectors.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Vast natural landscape with scientific data overlays cleanly delineating tree canopy density, waterways, and elevation curves.
- **Color Palette:** Deep rainforest emerald `#064E3B`, vibrant vegetation green `#10B981`, gold elevation contours `#F59E0B`.
- **Image Generation Prompt:**
  > `High-altitude aerial photography of dense tropical rainforest and agricultural plantations, overlaid with subtle translucent topographic contour lines and multispectral vegetation health grids, cinematic documentary style, 8k --ar 16:9`
- **Video Generation Prompt:**
  > `Slow aerial drone sweep across lush rainforest canopy with gentle wind moving the trees, subtle translucent multispectral green and gold scanner grid sliding across the terrain, seamless 8-second loop`

---

### 08. Dr. Ganoderma — Oil Palm Disease Intelligence
- **File Name:** `tech-08-ganoderma.mp4` / `tech-08-ganoderma.webm` (Still: `tech-08-ganoderma.webp`)
- **Technology / Area:** Precision Agriculture & Fungal Detection
- **Intended Placement:** `librae.work/` & `librae.work/ganoderma`
- **Scene Description:** High-definition aerial view of an oil palm plantation at golden hour. A scientific thermal/multispectral lens scans across rows of palms, highlighting subterranean root stress signatures before visible canopy wilting occurs.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Symmetrical rows of mature palm trees leading toward the horizon, with specific target palms highlighted by subtle circular radar beacons.
- **Image Generation Prompt:**
  > `Aerial golden hour drone photograph of an expansive oil palm plantation, subtle scientific multispectral overlay highlighting early vegetation stress signatures on specific trees, National Geographic documentary quality, 8k --ar 16:9`
- **Video Generation Prompt:**
  > `Slow gliding drone perspective above geometric oil palm rows, soft light scanner beam moving across the trees revealing health indices, seamless 6-second loop`

---

### 09. Scientific Discovery & AYUSH Formulations
- **File Name:** `tech-09-science-formulation.mp4` / `tech-09-science-formulation.webm` (Still: `tech-09-science-formulation.webp`)
- **Technology / Area:** Computational Research & Botanical Chemistry
- **Intended Placement:** `librae.work/` & `librae.work/research` & `librae.work/formulation`
- **Scene Description:** Abstract crystalline botanical molecular lattice rotating in slow motion, undergoing computational screening. Incompatible combinations dissolve into mist while promising active compound bonds lock into brilliant amber light.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Centered 3D molecular structure with refraction caustics and clean dark background.
- **Image Generation Prompt:**
  > `Cinematic molecular model of botanical bioactive compounds rotating in dark laboratory environment, refractive glass-like atomic bonds glowing with golden amber light, scientific research aesthetic, ultra-sharp depth of field --ar 16:9`
- **Video Generation Prompt:**
  > `Slow rotational floating view of molecular chemical structure, light pulses traveling along covalent bonds, crystalline caustics, seamless 6-second loop`

---

### 10. Librae Energy — Advanced Energy Storage
- **File Name:** `tech-10-energy.mp4` / `tech-10-energy.webm` (Still: `tech-10-energy.webp`)
- **Technology / Area:** Non-Flammable Battery Research
- **Intended Placement:** `librae.work/` & `librae.work/energy`
- **Scene Description:** Cutaway exploded visualization of a modern solid-state battery cell. Non-flammable solid electrolyte layers glow with soft emerald and golden ions moving steadily without thermal runaway risk.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Architectural exploded component layers floating horizontally with clear spacing.
- **Image Generation Prompt:**
  > `Exploded architectural diagram of a next-generation solid-state battery cell, glowing green and gold ionic layers, ceramic solid electrolyte, clean engineering studio lighting, precision aerospace rendering, 8k --ar 16:9`
- **Video Generation Prompt:**
  > `Exploded view of battery cell layers gently breathing and aligning, soft ionic currents pulsing through the solid electrolyte, seamless 6-second loop`

---

### 11. Librae India Hub
- **File Name:** `india-hero-paddy.mp4` / `india-hero-paddy.webm` (Still: `india-hero-paddy.webp`)
- **Technology / Area:** Regional Agricultural Sovereignty & Frontier Science
- **Intended Placement:** `india.librae.work` / `librae.work/india`
- **Scene Description:** Sunrise over expansive Indian emerald-green paddy fields with morning mist rising, transitioning seamlessly into an advanced agricultural drone flight and rural scientific laboratory.
- **Aspect Ratio:** 16:9
- **Resolution:** 1920×1080
- **Composition:** Low horizon showing lush paddy terrace water reflections; warm golden sunrise filling the upper sky.
- **Image Generation Prompt:**
  > `Cinematic wide-angle morning aerial view of vast Indian paddy fields with glowing water reflections during golden hour sunrise, subtle autonomous drone surveying crops in distance, majestic, inspiring, National Geographic photography, 8k --ar 16:9`
- **Video Generation Prompt:**
  > `Slow forward aerial drift over lush green paddy fields at sunrise, golden sun rays breaking through morning mist, water glinting in the terraces, seamless 8-second loop`

---

## Progressively Loaded Fallbacks & Programmatic Canvas Engines

Until management completes generation and delivery of these video loops, the Librae staging system automatically renders:
1. **Kinetic CSS & WebGL Canvas Visualizers** (Interactive Orbital Horizon, LIA Real-time Interceptor, Synapse Swarm Mesh, Dr. Ganoderma Multispectral Scanner).
2. **High-Resolution Vector Geometry & Photorealistic SVG Art** for 0ms load time and immediate presentation to stakeholders.
3. **Automated Asset Hot-Swapping:** As soon as videos are added to `public/media/cinematic/[file-name]`, the frontend automatically promotes them from programmatic canvas to high-definition video playback!
