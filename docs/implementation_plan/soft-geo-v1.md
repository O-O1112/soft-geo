# soft-geo 開源 UI/UX 套件實作規劃

## 1. 專案範圍與結構
- 專案目錄：`C:\Users\liguo\.gemini\antigravity\scratch\soft-geo`
- Figma 主檔：https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y (`fileKey: 1Pszy0Kk7LFn0vNYvS0G2Y`)
- 雙輸出形態：
  1. `dist-lib/` + `src/tokens/`: 可匯入的 React 19 + TypeScript + CSS Variables (`--sg-*`) 套件
  2. `dist/` (Vite Interactive Showcase): 互動式組件展示架與實戰模板網站

## 2. Token 層 (`src/tokens/`)
- 完整對齊 Figma 3 組 Collections (`Primitives`, `Semantic`, `Spacing & Radii`) 共 50+ 設計變數
- 提供 `--sg-bg-canvas` (`#F3F6FB`)、`--sg-bg-surface` (`#FFFFFF`)、`--sg-bg-navy` (`#151D2E`)、`--sg-accent-azure` (`#3B5BFF`)、`--sg-accent-mint` (`#2DD4BF`)、`--sg-accent-coral` (`#FB7185`)、`--sg-accent-amber` (`#FBBF24`)、`--sg-radius-*` 與雙陰影樣式

## 3. 元件庫清冊 (29 組 React 元件)
- **Geometry & Identity (5)**：`GeoShape`, `GeoContainer` (`Ticket` / `Chamfer` / `Arch` / `Notched`), `MascotCloud`, `GeoAvatar`, `GeoIconButton`
- **Surfaces, Navigation & Overlays (8)**：`BentoCard`, `Chip`, `GeoModal`, `GeoNavbar`, `GeoSidebarRail`, `GeoTabs`, `GeoBreadcrumbs`, `GeoAccordion`, `GeoDrawer`, `CommandPalette`, `PopoverMenu`
- **Data Visualization & Lists (7)**：`DonutGauge`, `SemiArchGauge`, `SparkBars`, `WaveBars`, `StatKPI`, `WeekStrip`, `ListRow`, `SkeletonRow`, `BentoTable`, `GeoTimeline`, `StatusPill`, `OnboardingStepper`, `AppUsageBar`
- **Forms & Feedback (9)**：`ButtonPill`, `SwitchControl`, `CheckboxControl`, `RadioControl`, `SegmentedToggle`, `InputField`, `PinCodeInput`, `SelectDropdown`, `SliderRuleCard`, `DateRangePicker`, `GeoTooltip`, `ToastBanner`, `LinearProgress`, `AlertBanner`, `EmptyState`, `TokenSwatchCard`

## 4. 驗證與整合
- Vitest + React Testing Library 單元互動測試 (`npm test`)
- Vite Showcase 建置 (`npm run build`) 與套件建置 (`npm run build:lib`)
- Figma Code Connect 對應範本 (`figma/*.figma.tsx`)
- 全域本機 Skill (`C:\Users\liguo\.gemini\config\skills\soft-geo\SKILL.md`)
