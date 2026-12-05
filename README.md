# soft-geo

柔霧雲白（`#F3F6FB`）× 深海夜藍（`#151D2E`）雙色 Bento 軟幾何開源 UI/UX 設計系統與 React 元件庫。

- **Figma 設計系統主檔**：https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y （29 組母版元件 · 100 個變體樣式）
- **GitHub 開源倉儲**：https://github.com/O-O1112/soft-geo

## 特性
- **50+ Design Tokens (`src/tokens/tokens.css`)**：涵蓋語意色彩、間距階梯（`4px`–`48px`）、圓角規範（`12px`–`999px`）與雙層陰影（`--sg-shadow-bento` / `--sg-shadow-navy`），支援直接作為 Tailwind CSS v4 `@theme` 或純 CSS 變數使用。
- **Figma ↔ React 1:1 雙向對齊（29 組元件家族 / 46 個匯出 React 元件）**：
  - **Geometry & Identity**：`GeoShape`、`GeoContainer`（Ticket / Chamfer / Arch / Notched）、`MascotCloud`、`GeoAvatar`、`GeoIconButton`
  - **Surfaces & Navigation**：`BentoCard`、`Chip`、`GeoModal`、`GeoNavbar`、`GeoSidebarRail`、`GeoTabs`、`GeoBreadcrumbs`
  - **Data & Metrics**：`DonutGauge`、`SemiArchGauge`、`SparkBars`、`WaveBars`、`StatKPI`、`WeekStrip`、`ListRow`、`SkeletonRow`、`StatusPill`、`OnboardingStepper`、`AppUsageBar`
  - **Forms & Feedback**：`ButtonPill`、`SwitchControl`、`CheckboxControl`、`RadioControl`、`SegmentedToggle`、`InputField`、`PinCodeInput`、`SelectDropdown`、`SliderRuleCard`、`GeoTooltip`、`ToastBanner`、`LinearProgress`、`AlertBanner`、`EmptyState`
  - **Extended Kit**：`GeoAccordion`、`GeoDrawer`、`CommandPalette`、`BentoTable`、`GeoPagination`、`GeoTimeline`、`DateRangePicker`、`PopoverMenu`、`TokenSwatchCard`

## 快速開始

```bash
npm install
npm run dev       # 啟動互動式組件展示架與實戰模板預覽網站
npm test          # 執行 Vitest 單元與互動測試
npm run build     # 建置展示網站 (dist/)
npm run build:lib # 建置可匯入套件與 .d.ts 型別宣告 (dist-lib/)
```

## 在專案中使用

```tsx
import 'soft-geo/tokens.css';
import { BentoCard, MascotCloud, ButtonPill, DonutGauge } from 'soft-geo';

export function FocusCard() {
  return (
    <BentoCard surface="navy" className="flex items-center gap-5">
      <MascotCloud mood="happy" size={76} />
      <DonutGauge value={78} color="mint" />
      <ButtonPill variant="primary">開始專注</ButtonPill>
    </BentoCard>
  );
}
```
