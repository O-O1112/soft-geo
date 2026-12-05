# soft-geo v1.1.0 建置與驗證紀錄

- **GitHub 開源儲存庫**：https://github.com/O-O1112/soft-geo (`main` 分支，最新 commit `b777a0b`)
- **Figma 設計檔**：https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y (`1Pszy0Kk7LFn0vNYvS0G2Y` · **29 組母版 · 100 個變體樣式**)
- **本地專案路徑**：`C:\Users\liguo\.gemini\antigravity\scratch\soft-geo`
- **本機 Antigravity Skill**：`C:\Users\liguo\.gemini\config\skills\soft-geo\SKILL.md`

## 已完成項目
1. **Figma ↔ React 1:1 完整同步（`02 · Components` 新增 SHELF 06）**：
   - 於 Figma 補繪全 8 組擴充元件（`GeoAccordion`, `GeoDrawer`, `CommandPalette`, `BentoTablePagination`, `GeoTimeline`, `DateRangePicker`, `PopoverMenu`, `TokenSwatchCard`）並更新 Cover 規格指標為 `29 / 100`，`docs/spec/figma-mapping.json` 同步對應全部 29 組。
2. **React UI 元件庫（46 個具名匯出元件）與展示網站 (`http://localhost:5175/`)**：
   - 修復 `LinearProgress` 於深海夜藍卡片上的高對比白字樣式 (`dark` prop)。
3. **驗證與發布結果**：
   - `npm test` (`vitest run`)：1 檔 **6 項測試全數通過** (`395ms`)。
   - `npm run build` (`tsc --noEmit && vite build`)：展示站建置成功（`dist/assets/index-Cllv7ouM.js 305.17 kB`）。
   - `npm run build:lib` (`tsc -p tsconfig.lib.json && vite build --config vite.lib.config.ts`)：套件打包成功（`dist-lib/soft-geo.js 65.27 kB`、`dist-lib/soft-geo.css 1.46 kB`）。
   - GitHub 公開儲存庫 `O-O1112/soft-geo` 建立並推送完成。
