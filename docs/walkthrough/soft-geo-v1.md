# soft-geo v1.2.0 多版本場景包與動效驗證紀錄

- **GitHub 開源儲存庫**：https://github.com/O-O1112/soft-geo （`v1.2.0`）
- **Figma 設計系統主檔**：https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y （29 組母版 · 100 變體）
- **本地路徑**：`C:\Users\liguo\.gemini\antigravity\scratch\soft-geo`

## 本次升級內容
1. **五大網站場合主題包 (`src/packs/*.css`)**：`focus.css`、`creative.css`、`night-ops.css`、`wellness.css`、`editorial.css`（皆可透過 `soft-geo/packs/*.css` 單獨匯入或由 `<SoftGeoProvider>` 動態切換）。
2. **四檔彈性物理動畫 (`src/tokens/motion.css`)**：`elastic`、`calm`、`playful`、`off`（含 `prefers-reduced-motion` 自動降階），注入 `MascotCloud` 漂浮眨眼與點擊壓扁、`GeoShape` 星徽旋轉、`GeoContainer` 掃光/脈衝環、`WaveBars`/`SparkBars` 律動、`Switch`/`Checkbox`/`Modal`/`Drawer`/`Toast` 動態反饋。
3. **開源分類整理**：補齊 MIT `LICENSE`、分類版 `README.md` 與 `package.json` 多入口 `exports`。

## 驗證數據
- `npm test`：7 項測試全數通過。
- `npm run build` / `npm run build:lib`：均通過（含 `.d.ts` 宣告與 `dist-lib/soft-geo.css` / `dist-lib/soft-geo.js`）。
- 瀏覽器實機切換 5 大版本包（含 `Night Ops` 深色模式與 `GeoNavigation` `SidebarRail` 版面修正複驗）與 4 檔動效皆正常無 Console 錯誤。
