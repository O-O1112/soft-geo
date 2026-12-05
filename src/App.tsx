import React, { useEffect, useState } from 'react';
import {
  BentoCard,
  ButtonPill,
  CommandPalette,
  GeoDrawer,
  GeoModal,
  GeoTabs,
  MascotCloud,
  SOFT_GEO_FIGMA,
  SOFT_GEO_RADII,
  SOFT_GEO_TOKENS,
  ToastBanner,
  TokenSwatchCard,
} from './index';
import { ShelfPage } from './showcases/ShelfPage';
import { TemplatesPage } from './showcases/TemplatesPage';

export const App: React.FC = () => {
  const [view, setView] = useState<'shelf' | 'templates' | 'tokens'>('shelf');
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((prev) => (prev === msg ? null : prev)), 2600);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--sg-bg-canvas)] text-[var(--sg-text-primary)] pb-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-6 space-y-6">
        {/* Top Navy Hero Bar */}
        <header className="rounded-[28px] bg-[var(--sg-bg-navy)] text-white p-5 sm:p-6 shadow-[var(--sg-shadow-navy)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <MascotCloud mood="normal" size={50} />
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl font-black tracking-tight">soft-geo UI / UX</h1>
                <span className="rounded-full bg-[var(--sg-bg-navy-elevated)] text-[var(--sg-accent-mint)] px-3 py-0.5 text-[11px] font-bold">
                  v1.1 · Open-Source Kit
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                柔霧雲白 × 深海夜藍雙色 Bento 設計系統 · 29 組可互動 React 元件
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <GeoTabs
              activeId={view}
              onChange={(v) => setView(v as 'shelf' | 'templates' | 'tokens')}
              tabs={[
                { id: 'shelf', label: '組件展示架' },
                { id: 'templates', label: '實戰模板' },
                { id: 'tokens', label: 'Tokens 字典' },
              ]}
            />
            <ButtonPill size="sm" variant="primary" onClick={() => setCmdOpen(true)}>
              ⌘K 快速指令
            </ButtonPill>
            <a
              href={SOFT_GEO_FIGMA.fileUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[var(--sg-bg-navy-elevated)] hover:bg-slate-700 px-3.5 py-1.5 text-[11px] font-bold text-slate-200 transition-colors"
            >
              Figma 設計稿 ↗
            </a>
          </div>
        </header>

        {view === 'shelf' && (
          <ShelfPage
            onOpenModal={() => setModalOpen(true)}
            onOpenDrawer={() => setDrawerOpen(true)}
            onOpenCmd={() => setCmdOpen(true)}
            onCopyToast={showToast}
          />
        )}

        {view === 'templates' && <TemplatesPage />}

        {view === 'tokens' && (
          <div className="space-y-6">
            <BentoCard surface="light" className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">Color System (點擊一鍵複製 CSS 變數)</h2>
                <span className="text-xs text-[var(--sg-text-secondary)]">tokens.css</span>
              </div>
              {SOFT_GEO_TOKENS.map((grp) => (
                <div key={grp.group} className="space-y-2.5">
                  <h3 className="text-xs font-bold text-[var(--sg-text-secondary)]">{grp.group}</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                    {grp.items.map((item) => (
                      <TokenSwatchCard key={item.name} {...item} />
                    ))}
                  </div>
                </div>
              ))}
            </BentoCard>

            <BentoCard surface="light" className="space-y-4">
              <h2 className="text-base font-bold">Corner Radii Hierarchy</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {SOFT_GEO_RADII.map((r) => (
                  <div
                    key={r.token}
                    className="bg-[var(--sg-bg-canvas)] border-2 border-[var(--sg-accent-azure)] p-4 text-center space-y-1"
                    style={{ borderRadius: r.px }}
                  >
                    <div className="text-xs font-bold">{r.px}</div>
                    <div className="text-[10px] font-mono text-[var(--sg-text-secondary)]">{r.token}</div>
                    <div className="text-[10px] text-[var(--sg-text-secondary)]">{r.role}</div>
                  </div>
                ))}
              </div>
            </BentoCard>
          </div>
        )}
      </div>

      {/* Interactive Global Overlays */}
      <GeoModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="休息時間到"
        description="您已連續專注 45 分鐘，起來喝水、看看遠方讓眼睛休息一下吧。"
        onPrimary={() => showToast('已啟動 5 分鐘護眼休息！')}
      />

      <GeoDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="soft-geo 安裝與引入指南">
        <div className="space-y-4 text-xs leading-relaxed text-[var(--sg-text-secondary)]">
          <p>將 CSS Tokens 與 React 元件直接匯入任何 React + Tailwind v4 或 Vite 專案：</p>
          <pre className="rounded-[18px] bg-[var(--sg-bg-navy)] text-slate-100 p-4 overflow-x-auto text-[11px]">
            {`import '@soft-geo/tokens.css';\nimport { BentoCard, MascotCloud, ButtonPill } from 'soft-geo';`}
          </pre>
          <p>設計稿 Figma 檔案亦可透過 Antigravity Figma MCP 雙向讀取所有變數與展示架。</p>
        </div>
      </GeoDrawer>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        commands={[
          { id: 'c1', category: 'View', label: '切換到「組件展示架」', hint: '1', onRun: () => setView('shelf') },
          { id: 'c2', category: 'View', label: '切換到「實戰模板預覽」', hint: '2', onRun: () => setView('templates') },
          { id: 'c3', category: 'View', label: '開啟「Tokens 字典」', hint: '3', onRun: () => setView('tokens') },
          { id: 'c4', category: 'Overlay', label: '開啟 GeoModal 休憩彈窗', onRun: () => setModalOpen(true) },
          { id: 'c5', category: 'Overlay', label: '開啟安裝指南 Drawer', onRun: () => setDrawerOpen(true) },
        ]}
      />

      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 w-80">
          <ToastBanner variant="navy" message={toastMsg} actionLabel="關閉" onAction={() => setToastMsg(null)} />
        </div>
      )}
    </div>
  );
};
