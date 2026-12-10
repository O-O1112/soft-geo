# soft-geo

[English](README.md) | 繁體中文

**Soft-Geometric Bento UI/UX Design System（v1.5）** — 為不同網站與產品場合打造的 **多版本主題包（5 Editions）＋ 彈性幾何物理動效（4 Motion Presets）＋ 版本專屬大字歡迎橫幅系統** 開源 React 元件庫與設計 Token 系統。

![soft-geo v1.5 封面總覽](docs/assets/cover-150.png)

### v1.5 版本亮點
- **`VersionSplashBanner`**：向經典開源創意軟體致敬的寬幅向量插畫橫幅，主打 **超大雕塑字樣 `1.5` 專屬版本徽章**，內建 3 款風格（`幾何群島 × 鋼筆`／`極簡鋼筆留白`／`霓虹流光撞色`）即時切換。
- **`SoftGeoWelcomeModal`**：開箱即用的三分頁歡迎視窗（`快速設定`／`關於 1.5`／`開始創作`），內建 5 大主題與動效即切換及底部「每次啟動時顯示」控制項。

![soft-geo v1.5 歡迎視窗](docs/assets/welcome-150.png)

- **線上即時預覽站（Live Demo）**：https://o-o1112.github.io/soft-geo/
- **GitHub 倉儲**：https://github.com/O-O1112/soft-geo
- **Figma 設計系統主檔**：https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y （29 組母版元件 · 100 個變體樣式）
- **授權條款**：MIT ([LICENSE](LICENSE))

---

## 快速開始（30 秒零門檻套用）

### 方式 A — 一行 CLI 腳手架直接複製進現有專案（無需綁定 npm）

```bash
# 互動挑選版本包與動效性格
npx --yes github:O-O1112/soft-geo init

# 或直接指定場合包與輸出資料夾
npx --yes github:O-O1112/soft-geo init --edition=night-ops --motion=elastic --dir=src/soft-geo
```

### 方式 B — 從 GitHub 直接安裝完整 React + TypeScript 套件

```bash
npm install github:O-O1112/soft-geo
```

### 方式 C — Zero-React 純 CSS 懶人單檔（`soft-geo/dropin.css`）

純 HTML、Vue、Svelte 或 Tauri 頁面只要引入單一 CSS 檔，即可套用所有色彩、圓角、Bento 與動效 class：

```html
<link rel="stylesheet" href="./soft-geo-dropin.css" />
<body class="sg-canvas" data-sg-edition="creative" data-sg-motion="playful">
  <div class="sg-bento-navy sg-float">
    <span class="sg-badge sg-badge-mint">Ready</span>
    <h2>soft-geo Bento</h2>
    <button class="sg-pill sg-pill-primary">立即體驗</button>
  </div>
</body>
```

---

## 一、五大場景版本包（按網站場合挑選引入）

每個版本包皆為獨立 CSS Token 組合，可單獨匯入指定場合包，或使用 `<SoftGeoProvider>` 於執行期切換：

| 版本包 | CSS 匯入路徑 | 適用網站與產品場合 | 視覺色系與圓角 | 預設動效 |
|---|---|---|---|---|
| **Focus Studio** | `soft-geo/packs/focus.css` | 桌面工具、專注控制中心、生產力儀表板 | `#F3F6FB` 雲白 × `#151D2E` 夜藍 · `28px` | `elastic` |
| **Creative Brand** | `soft-geo/packs/creative.css` | 品牌官網、設計工作室、活動與產品落地頁 | `#FFFBF4` 暖白 × `#22163B` 莓紫 × `#FF5D73` · `32px` | `playful` |
| **Night Ops** | `soft-geo/packs/night-ops.css` | AI 控制台、DevOps 監控台、金融分析終端 | `#0B101B` 暗夜 × `#131B2E` × `#818CF8` 青靛 · `22px` | `elastic` |
| **Wellness** | `soft-geo/packs/wellness.css` | 健康日記、心理紀錄、語言學習與教育網站 | `#F2F7F4` 鼠尾草 × `#16302B` 墨綠 · `30px` | `calm` |
| **Editorial Ink** | `soft-geo/packs/editorial.css` | 開源文件站、企業 SaaS 後台、B2B 報表 | `#F8FAFC` 冷白 × `#0F172A` 曜石黑 · `16px` | `calm` |

```tsx
// 方式 1：只引入單一場合包（輕量打包）
import 'soft-geo/tokens.css';
import 'soft-geo/motion.css';
import 'soft-geo/packs/night-ops.css';

// 方式 2：執行期動態切換版本包與動畫性格
import { SoftGeoProvider, BentoCard, MascotCloud, ButtonPill } from 'soft-geo';

export function App() {
  return (
    <SoftGeoProvider edition="creative" motion="playful">
      <BentoCard surface="navy" className="flex items-center gap-4">
        <MascotCloud mood="happy" />
        <ButtonPill variant="primary">開始體驗</ButtonPill>
      </BentoCard>
    </SoftGeoProvider>
  );
}
```

---

## 二、Foundations 與四檔彈性物理動畫（`src/tokens/motion.css`）

![soft-geo Foundations 設計系統字典](docs/assets/foundations.png)

透過 `soft-geo/motion.css` 驅動 GPU 合成層動態（自動尊重 `prefers-reduced-motion: reduce`）：

- **`elastic`（預設）**：`cubic-bezier(0.34, 1.56, 0.64, 1)` 物理彈簧過衝曲線，包含 `MascotCloud` 漂浮眨眼與點擊 Q 彈壓扁、`CheckboxControl` SVG 筆畫繪製、`SwitchControl` 彈性滑動與 `WaveBars` 音浪律動。
- **`calm`**：`4.8s` 低幅度慢呼吸，適合長時間駐留桌面的專注與健康軟體。
- **`playful`**：高張力彈跳、`SoftStar` 星徽旋動、`Ticket` 斜角掃光 Shimmer 與 `Notched` 脈衝呼吸環。
- **`off`**：關閉主動位移與循環動畫，保留語意色彩反饋。

---

## 三、組件分類展示架（29 組設計家族 · 46 個匯出 React 元件）

![soft-geo 29 組元件展示架](docs/assets/component-shelf.png)

| 分類目錄 | 檔案 | 包含元件 |
|---|---|---|
| **01 · 幾何與品牌角色** | `src/components/geometry.tsx` | `GeoShape` (6 形狀)、`GeoContainer` (Ticket / Chamfer / Arch / Notched)、`MascotCloud` (4 情緒)、`GeoAvatar`、`GeoIconButton` |
| **02 · 容器與導覽系統** | `src/components/surfaces.tsx` | `BentoCard`、`Chip`、`GeoModal`、`GeoNavbar`、`GeoSidebarRail`、`GeoTabs`、`GeoBreadcrumbs` |
| **03 · 數據儀表與列表** | `src/components/data.tsx` | `DonutGauge`、`SemiArchGauge`、`SparkBars`、`WaveBars`、`StatKPI`、`WeekStrip`、`ListRow`、`SkeletonRow`、`StatusPill`、`OnboardingStepper`、`AppUsageBar` |
| **04 · 表單、開關與回饋** | `src/components/controls.tsx` | `ButtonPill`、`SwitchControl`、`CheckboxControl`、`RadioControl`、`SegmentedToggle`、`InputField`、`PinCodeInput`、`SelectDropdown`、`SliderRuleCard`、`GeoTooltip`、`ToastBanner`、`LinearProgress`、`AlertBanner`、`EmptyState` |
| **05 · 進階互動套件** | `src/components/extended.tsx` | `GeoAccordion`、`GeoDrawer` (Right / BottomSheet)、`CommandPalette` (⌘K)、`BentoTable`、`GeoPagination`、`GeoTimeline`、`DateRangePicker`、`PopoverMenu`、`TokenSwatchCard` |
| **06 · 版本與動效核心** | `src/components/motion.tsx` | `SoftGeoProvider`、`useSoftGeo`、`SOFT_GEO_EDITIONS`、`SOFT_GEO_MOTIONS` |
| **07 · 版本專屬歡迎系統** | `src/components/versionSplash.tsx` | `VersionSplashBanner`（3 款插畫風格）、`SoftGeoWelcomeModal`、`VERSION_SPLASH_VARIANTS` |

---

## 四、實戰模板預覽

| 桌機控制中心 | 數據分析與規則工作室 | 精靈、鎖屏彈窗與手機伴侶 |
|---|---|---|
| ![桌機控制中心](docs/assets/template-desktop.png) | ![數據分析工作室](docs/assets/template-studio.png) | ![精靈與手機端實機預覽](docs/assets/template-mobile.png) |

---

## 五、開發與指令

```bash
npm install
npm run dev       # 啟動互動式組件展示架（可即時切換 5 大版本包 × 4 檔動效）
npm test          # 執行 Vitest 單元與互動測試
npm run build     # 建置展示網站 (dist/)
npm run build:lib # 建置 ESM 套件與 TypeScript 宣告 (dist-lib/)
```
