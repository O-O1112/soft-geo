# soft-geo

English | [繁體中文](README.zh-TW.md)

**Soft-Geometric Bento UI/UX Design System (v1.5)** — An open-source React component library, Tailwind CSS v4 theme preset, and Figma token system featuring **5 Scenario Edition Packs**, **4 Elastic Motion Presets**, and the **Inkscape-inspired `1.5` Version Splash & Welcome System**.

![Soft-Geo v1.5 Hero Cover](docs/assets/cover-150.png)

### What's New in v1.5
- **`VersionSplashBanner`**: Wide vector splash banner spotlighting an oversized sculptural **`1.5`** version numeral with 3 switchable art directions (`story`, `vector`, `neon`).
- **`SoftGeoWelcomeModal`**: Ready-to-use 3-tab startup dialog (`Quick Setup`, `About 1.5`, `Quick Start`) with live edition/motion controls and a `Show on startup` toggle.

![Soft-Geo v1.5 Welcome Dialog](docs/assets/welcome-150.png)

- **Live Interactive Demo**: https://o-o1112.github.io/soft-geo/
- **GitHub Repository**: https://github.com/O-O1112/soft-geo
- **Figma Design System**: https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y (29 Component Sets · 100 Variants)
- **License**: MIT ([LICENSE](LICENSE))

---

## Quick Start (30-Second Adoption)

### Option A — One-Line CLI Scaffold (`npx`, copies Tokens + Drop-In CSS into any project)

```bash
# Interactive mode (choose edition & motion preset)
npx --yes github:O-O1112/soft-geo init

# Or specify edition & target directory directly
npx --yes github:O-O1112/soft-geo init --edition=night-ops --motion=elastic --dir=src/soft-geo
```

### Option B — Install the Full React + TypeScript Library from GitHub

```bash
npm install github:O-O1112/soft-geo
```

### Option C — Zero-React Pure CSS Drop-In (`soft-geo/dropin.css`)

Works in plain HTML, Vue, Svelte, or Tauri windows with zero JS bundle:

```html
<link rel="stylesheet" href="./soft-geo-dropin.css" />
<body class="sg-canvas" data-sg-edition="creative" data-sg-motion="playful">
  <div class="sg-bento-navy sg-float">
    <span class="sg-badge sg-badge-mint">Ready</span>
    <h2>soft-geo Bento</h2>
    <button class="sg-pill sg-pill-primary">Get Started</button>
  </div>
</body>
```

---

## 1. Five Scenario Edition Packs (`src/packs/*.css`)

Import a standalone CSS edition pack for zero-overhead styling, or switch editions and motion presets dynamically at runtime with `<SoftGeoProvider>`:

| Edition Pack | CSS Import Path | Best For | Palette & Card Radius | Default Motion |
|---|---|---|---|---|
| **Focus Studio** | `soft-geo/packs/focus.css` | Desktop utilities, focus consoles, productivity dashboards | `#F3F6FB` Cloud × `#151D2E` Navy × `#3B5BFF` · `28px` | `elastic` |
| **Creative Brand** | `soft-geo/packs/creative.css` | Brand websites, design studios, creative landing pages | `#FFFBF4` Warm Cream × `#22163B` Berry × `#FF5D73` · `32px` | `playful` |
| **Night Ops** | `soft-geo/packs/night-ops.css` | AI consoles, DevOps telemetry, quant & dark dashboards | `#0B101B` Obsidian × `#131B2E` × `#818CF8` Indigo · `22px` | `elastic` |
| **Wellness** | `soft-geo/packs/wellness.css` | Health journals, learning platforms, lifestyle apps | `#F2F7F4` Sage × `#16302B` Forest Green · `30px` | `calm` |
| **Editorial Ink** | `soft-geo/packs/editorial.css` | Technical docs, SaaS admin panels, B2B reporting | `#F8FAFC` Slate White × `#0F172A` Ink · `16px` | `calm` |

```tsx
// Option 1: Import a single scenario pack
import 'soft-geo/tokens.css';
import 'soft-geo/motion.css';
import 'soft-geo/packs/night-ops.css';

// Option 2: Runtime switching via SoftGeoProvider
import { SoftGeoProvider, BentoCard, MascotCloud, ButtonPill } from 'soft-geo';

export function App() {
  return (
    <SoftGeoProvider edition="creative" motion="playful">
      <BentoCard surface="navy" className="flex items-center gap-4">
        <MascotCloud mood="happy" />
        <ButtonPill variant="primary">Get Started</ButtonPill>
      </BentoCard>
    </SoftGeoProvider>
  );
}
```

---

## 2. Foundations & Four Elastic Motion Presets (`src/tokens/motion.css`)

![soft-geo Foundations Specimen](docs/assets/foundations.png)

GPU-composited CSS animations driven by CSS custom properties (`data-sg-motion`), with built-in `prefers-reduced-motion: reduce` support:

- **`elastic` (default)**: Physical spring overshoot (`cubic-bezier(0.34, 1.56, 0.64, 1)`), featuring floating/blinking `MascotCloud` with click squish, SVG stroke-drawn `CheckboxControl`, spring-eased `SwitchControl`, and staggered `WaveBars` equalizer waves.
- **`calm`**: Subtle `4.8s` breathing float and soft transitions designed for long-running desktop tools.
- **`playful`**: Expressive bounce amplitudes, continuous `SoftStar` gentle rotation, diagonal `Ticket` shimmer sweep, and `Notched` pulse halo.
- **`off`**: Disables ambient movement and looping animations while preserving crisp semantic color transitions.

---

## 3. Categorized Component Showcase (29 Families · 46 React Exports)

![soft-geo 29 Component Sets Showcase Shelf](docs/assets/component-shelf.png)

| Category | Module | Exported Components |
|---|---|---|
| **01 · Geometry & Mascot** | `src/components/geometry.tsx` | `GeoShape` (Circle, Squircle, SoftHex, Diamond, SoftStar, Leaf), `GeoContainer` (Ticket, Chamfer, Arch, Notched), `MascotCloud` (4 moods), `GeoAvatar`, `GeoIconButton` |
| **02 · Surfaces & Navigation** | `src/components/surfaces.tsx` | `BentoCard`, `Chip`, `GeoModal`, `GeoNavbar`, `GeoSidebarRail`, `GeoTabs`, `GeoBreadcrumbs` |
| **03 · Data Viz & Lists** | `src/components/data.tsx` | `DonutGauge`, `SemiArchGauge`, `SparkBars`, `WaveBars`, `StatKPI`, `WeekStrip`, `ListRow`, `SkeletonRow`, `StatusPill`, `OnboardingStepper`, `AppUsageBar` |
| **04 · Forms & Feedback** | `src/components/controls.tsx` | `ButtonPill`, `SwitchControl`, `CheckboxControl`, `RadioControl`, `SegmentedToggle`, `InputField`, `PinCodeInput`, `SelectDropdown`, `SliderRuleCard`, `GeoTooltip`, `ToastBanner`, `LinearProgress`, `AlertBanner`, `EmptyState` |
| **05 · Extended Interactive Kit** | `src/components/extended.tsx` | `GeoAccordion`, `GeoDrawer` (`right` / `bottom` sheet), `CommandPalette` (`⌘K`), `BentoTable`, `GeoPagination`, `GeoTimeline`, `DateRangePicker`, `PopoverMenu`, `TokenSwatchCard` |
| **06 · Theme & Motion Core** | `src/components/motion.tsx` | `SoftGeoProvider`, `useSoftGeo`, `SOFT_GEO_EDITIONS`, `SOFT_GEO_MOTIONS` |
| **07 · Version Splash & Welcome** | `src/components/versionSplash.tsx` | `VersionSplashBanner` (`story` / `vector` / `neon`), `SoftGeoWelcomeModal`, `VERSION_SPLASH_VARIANTS` |

---

## 4. Real-World Templates Preview

| Desktop Control Hub | Analytics & Rules Studio | Onboarding, Modal & Mobile |
|---|---|---|
| ![Desktop Control Hub](docs/assets/template-desktop.png) | ![Analytics & Rules Studio](docs/assets/template-studio.png) | ![Onboarding Modal & Mobile Companion](docs/assets/template-mobile.png) |

---

## 5. Development & Build

```bash
npm install
npm run dev       # Launch interactive Showcase with live 5-edition & 4-motion switching
npm test          # Run Vitest + React Testing Library suite
npm run build     # Type-check and build the interactive Showcase site (dist/)
npm run build:lib # Emit TypeScript declarations and ESM bundle (dist-lib/)
```
