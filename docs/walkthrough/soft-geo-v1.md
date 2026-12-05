# soft-geo v1.3.0 輕鬆套用套件與 Live Demo 驗證紀錄

- **Live Demo 展示頁**：https://o-o1112.github.io/soft-geo/
- **GitHub 開源儲存庫**：https://github.com/O-O1112/soft-geo （`v1.3.0`）
- **Figma 設計系統主檔**：https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y （29 組母版 · 100 變體）
- **本地路徑**：`C:\Users\liguo\.gemini\antigravity\scratch\soft-geo`

## v1.3.0 升級內容
1. **三種輕鬆套用路徑**：
   - **路線 A（一鍵 CLI）**：`bin/cli.mjs` 提供 `npx --yes github:O-O1112/soft-geo init`，支援互動選單與 `--edition` / `--motion` / `--dir` 參數，自動複製 `tokens.css`、`motion.css`、`edition.css`、`soft-geo-dropin.css` 並產生 `soft-geo.example.html`。
   - **路線 B（GitHub 直裝）**：移除 `.gitignore` 中的 `dist-lib` 排除，確保 `npm install github:O-O1112/soft-geo` 可直接使用預建置 ESM 模組與 `.d.ts` 型別。
   - **路線 C（純 CSS 單檔 Drop-in）**：`src/tokens/dropin.css`（匯出為 `soft-geo/dropin.css`）內建 5 大場合主題、4 檔動效與 `.sg-*` Bento / Pill / Badge / Input 語意樣式，免裝 React 即可使用。
2. **GitHub Pages 自動化展示站**：
   - 新增 `.github/workflows/pages.yml` 與 `vite.config.ts` `base` 參數切換（`VITE_BASE: /soft-geo/`），推送即部署至 `https://o-o1112.github.io/soft-geo/`。
3. **README 快速上手改版**：
   - 同步更新 `README.md` 與 `README.zh-TW.md`，將 Live Demo 與三種 30 秒套用方案置頂呈現。

## v1.2.0 既有能力延續
- **五大網站場合主題包 (`src/packs/*.css`)**：`focus.css`、`creative.css`、`night-ops.css`、`wellness.css`、`editorial.css`。
- **四檔彈性物理動畫 (`src/tokens/motion.css`)**：`elastic`、`calm`、`playful`、`off`（含 `prefers-reduced-motion` 自動降階）。

## 驗證數據
- `npm test`：8 項測試全數通過（含 `bin/cli.mjs` 與 `src/tokens/dropin.css` 實測）。
- `npm run build` / `npm run build:lib`：均通過（含 `.d.ts` 宣告與 `dist-lib/soft-geo.css` / `dist-lib/soft-geo.js`）。
- GitHub Actions Pages 部署（Run `47504262160`）成功，Live Demo 與靜態資源皆回應 `HTTP 200`。
