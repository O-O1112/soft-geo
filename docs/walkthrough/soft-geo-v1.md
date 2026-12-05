# soft-geo v1.1.0 建置與驗證紀錄

- **本地專案路徑**：`C:\Users\liguo\.gemini\antigravity\scratch\soft-geo`
- **Figma 設計檔**：https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y (`1Pszy0Kk7LFn0vNYvS0G2Y`)
- **本機 Antigravity Skill**：`C:\Users\liguo\.gemini\config\skills\soft-geo\SKILL.md`

## 已完成項目
1. **CSS Tokens 與 Tailwind v4 主題 (`src/tokens/`)**：`tokens.css`、`tailwind-theme.css`、`index.ts`。
2. **React UI 元件庫 (`src/components/`，共 46 個具名匯出元件)**：
   - `geometry.tsx` (5)：`GeoShape`、`GeoContainer`、`MascotCloud`、`GeoAvatar`、`GeoIconButton`
   - `surfaces.tsx` (7)：`BentoCard`、`Chip`、`GeoModal`、`GeoNavbar`、`GeoSidebarRail`、`GeoTabs`、`GeoBreadcrumbs`
   - `data.tsx` (11)：`StatusPill`、`DonutGauge`、`SemiArchGauge`、`SparkBars`、`WaveBars`、`StatKPI`、`WeekStrip`、`ListRow`、`SkeletonRow`、`OnboardingStepper`、`AppUsageBar`
   - `controls.tsx` (14)：`ButtonPill`、`SwitchControl`、`CheckboxControl`、`RadioControl`、`SegmentedToggle`、`InputField`、`PinCodeInput`、`SelectDropdown`、`SliderRuleCard`、`GeoTooltip`、`ToastBanner`、`LinearProgress`、`AlertBanner`、`EmptyState`
   - `extended.tsx` (9)：`GeoAccordion`、`GeoDrawer`、`CommandPalette`、`BentoTable`、`GeoPagination`、`GeoTimeline`、`DateRangePicker`、`PopoverMenu`、`TokenSwatchCard`
3. **互動式 Showcase 展示網站 (`src/showcases/`, `src/App.tsx`)**：支援組件展示架（一鍵複製 JSX）、實戰模板（桌機工作台 / 分析工作室 / 手機實機框）、Tokens 字典與 `⌘K` Command Palette。
4. **Figma 對應規格 (`docs/spec/figma-mapping.json`)**：整理全部 21 組 Figma `ComponentSet` Node ID 至 React 元件的 1:1 映射。（註：官方 Figma Code Connect 上傳發布需 Organization / Enterprise 方案與已發布團隊庫，目前 Starter 草稿版由 `figma-mapping.json` 與本機 `soft-geo` Skill 承接對照。）

## 驗證結果
- `npm test` (`vitest run`)：1 個測試檔、6 項測試全數通過 (`479ms`)。
- `npm run build` (`tsc --noEmit && vite build`)：通過型別檢查與展示網站打包（`dist/assets/index-CT48Q1Rr.js 305.08 kB`）。
- `npm run build:lib` (`tsc -p tsconfig.lib.json && vite build --config vite.lib.config.ts`)：成功產生 `.d.ts` 型別宣告與 `dist-lib/soft-geo.js` (`65.18 kB`)、`dist-lib/soft-geo.css` (`1.46 kB`)。
