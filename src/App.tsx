import React, { useEffect, useState } from 'react';
import {
  BentoCard,
  ButtonPill,
  CommandPalette,
  GeoDrawer,
  GeoModal,
  GeoTabs,
  MascotCloud,
  SOFT_GEO_EDITIONS,
  SOFT_GEO_FIGMA,
  SOFT_GEO_MOTIONS,
  SOFT_GEO_RADII,
  SOFT_GEO_TOKENS,
  SoftGeoEdition,
  SoftGeoMotion,
  SoftGeoProvider,
  SoftGeoWelcomeModal,
  ToastBanner,
  TokenSwatchCard,
  VersionSplashBanner,
} from './index';
import { ShelfPage } from './showcases/ShelfPage';
import { TemplatesPage } from './showcases/TemplatesPage';

export const App: React.FC = () => {
  const [view, setView] = useState<'shelf' | 'templates' | 'tokens'>('shelf');
  const [edition, setEdition] = useState<SoftGeoEdition>('focus');
  const [motion, setMotion] = useState<SoftGeoMotion>('elastic');
  const [replayKey, setReplayKey] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [showWelcomeOnStartup, setShowWelcomeOnStartup] = useState<boolean>(() => {
    try {
      return localStorage.getItem('soft-geo-welcome-v15') !== '0';
    } catch {
      return true;
    }
  });
  const [welcomeOpen, setWelcomeOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem('soft-geo-welcome-v15') !== '0';
    } catch {
      return true;
    }
  });
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleStartupPref = (checked: boolean) => {
    setShowWelcomeOnStartup(checked);
    try {
      localStorage.setItem('soft-geo-welcome-v15', checked ? '1' : '0');
    } catch {
      // Ignore storage failures in sandboxed origins
    }
  };

  const activeEdition = SOFT_GEO_EDITIONS.find((e) => e.id === edition) ?? SOFT_GEO_EDITIONS[0];

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((prev) => (prev === msg ? null : prev)), 2600);
  };

  const selectEdition = (nextId: SoftGeoEdition) => {
    const found = SOFT_GEO_EDITIONS.find((e) => e.id === nextId);
    setEdition(nextId);
    if (found) {
      setMotion(found.defaultMotion);
      showToast(`已切換場景版：${found.name}`);
    }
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
    <SoftGeoProvider edition={edition} motion={motion}>
      <div className="min-h-screen bg-[var(--sg-bg-canvas)] text-[var(--sg-text-primary)] pb-16 transition-colors duration-300">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-6 space-y-5">
          {/* Top Navy Hero Bar */}
          <header className="rounded-[var(--sg-radius-card,28px)] bg-[var(--sg-bg-navy)] text-white p-5 sm:p-6 shadow-[var(--sg-shadow-navy)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border border-white/10">
            <div className="flex items-center gap-4">
              <MascotCloud mood={edition === 'creative' ? 'happy' : edition === 'night-ops' ? 'alert' : 'normal'} size={52} />
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-xl font-black tracking-tight">soft-geo UI / UX</h1>
                  <button
                    type="button"
                    onClick={() => setWelcomeOpen(true)}
                    className="rounded-full bg-[var(--sg-bg-navy-elevated)] hover:brightness-110 text-[var(--sg-accent-mint)] px-3 py-0.5 text-[11px] font-bold cursor-pointer transition-all"
                    title="開啟 Soft-Geo 1.5 版本專屬歡迎畫面"
                  >
                    v1.5 · 5 Editions + Kinetics
                  </button>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  多版本場景視覺包（{activeEdition.name} · {activeEdition.scenario}）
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
              <ButtonPill size="sm" variant="mint" onClick={() => setWelcomeOpen(true)}>
                1.5 版本歡迎頁
              </ButtonPill>
              <ButtonPill size="sm" variant="primary" onClick={() => setCmdOpen(true)}>
                ⌘K 指令
              </ButtonPill>
              <a
                href={SOFT_GEO_FIGMA.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[var(--sg-bg-navy-elevated)] hover:brightness-110 px-3.5 py-1.5 text-[11px] font-bold text-slate-200 transition-all"
              >
                Figma ↗
              </a>
            </div>
          </header>

          {/* Multi-Edition & Motion Switcher Bar */}
          <BentoCard surface="light" padding="sm" className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-[var(--sg-text-secondary)] mr-1">網站場合版：</span>
              {SOFT_GEO_EDITIONS.map((ed) => {
                const active = ed.id === edition;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectEdition(ed.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold inline-flex items-center gap-2 border sg-anim-press cursor-pointer ${
                      active
                        ? 'bg-[var(--sg-tint-azure)] border-[var(--sg-accent-azure)] text-[var(--sg-accent-azure)]'
                        : 'bg-[var(--sg-bg-canvas)] border-transparent text-[var(--sg-text-primary)] hover:border-[var(--sg-border-subtle)]'
                    }`}
                  >
                    <span className="inline-flex -space-x-1">
                      {ed.previewColors.map((hex) => (
                        <span key={hex} className="w-2.5 h-2.5 rounded-full border border-white/80" style={{ backgroundColor: hex }} />
                      ))}
                    </span>
                    <span>{ed.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t xl:border-t-0 xl:border-l border-[var(--sg-border-subtle)] pt-3 xl:pt-0 xl:pl-4">
              <span className="text-[11px] font-bold text-[var(--sg-text-secondary)] mr-1">動效版本：</span>
              {SOFT_GEO_MOTIONS.map((m) => {
                const active = m.id === motion;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={active}
                    title={m.desc}
                    onClick={() => {
                      setMotion(m.id);
                      showToast(`動效切換為：${m.label}`);
                    }}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--sg-bg-navy)] text-white'
                        : 'bg-[var(--sg-bg-canvas)] text-[var(--sg-text-secondary)] hover:text-[var(--sg-text-primary)]'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
              <ButtonPill size="sm" variant="ghost" onClick={() => setReplayKey((k) => k + 1)}>
                重播動效
              </ButtonPill>
            </div>
          </BentoCard>

          <div key={replayKey} className="space-y-5">
            {view === 'shelf' && (
              <>
                <VersionSplashBanner
                  version="1.5"
                  allowVariantSwitch
                  editionLabel="SOFT-GEO · RELEASE 1.5"
                  subtitle="5 EDITIONS · 4 KINETICS · BENTO SYSTEM"
                  className="rounded-[var(--sg-radius-card,28px)] shadow-[var(--sg-shadow-navy)] border border-white/10"
                />
                <ShelfPage
                  onOpenModal={() => setModalOpen(true)}
                  onOpenDrawer={() => setDrawerOpen(true)}
                  onOpenCmd={() => setCmdOpen(true)}
                  onCopyToast={showToast}
                />
              </>
            )}

            {view === 'templates' && <TemplatesPage />}

            {view === 'tokens' && (
              <div className="space-y-6">
                <BentoCard surface="light" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold">五大場景版本包匯入指南 (Packs Registry)</h2>
                    <span className="text-xs text-[var(--sg-text-secondary)]">src/packs/*.css</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
                    {SOFT_GEO_EDITIONS.map((ed) => (
                      <div
                        key={ed.id}
                        className="rounded-[20px] bg-[var(--sg-bg-canvas)] border border-[var(--sg-border-subtle)] p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold">{ed.name}</span>
                            <div className="flex gap-1">
                              {ed.previewColors.map((hex) => (
                                <span key={hex} className="w-3 h-3 rounded-full border border-white/70" style={{ backgroundColor: hex }} />
                              ))}
                            </div>
                          </div>
                          <div className="text-[11px] font-semibold text-[var(--sg-accent-azure)] mt-1">{ed.tagline}</div>
                          <p className="text-[11px] text-[var(--sg-text-secondary)] mt-1">{ed.scenario}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => selectEdition(ed.id)}
                          className="rounded-full bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] px-3 py-1 text-[10px] font-mono text-[var(--sg-text-primary)] hover:border-[var(--sg-accent-azure)] cursor-pointer text-left truncate"
                        >
                          {ed.importPath}
                        </button>
                      </div>
                    ))}
                  </div>
                </BentoCard>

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
        </div>

        {/* Interactive Global Overlays */}
        <GeoModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="休息時間到"
          description="您已連續專注 45 分鐘，起來喝水、看看遠方讓眼睛休息一下吧。"
          onPrimary={() => showToast('已啟動 5 分鐘護眼休息！')}
        />

        <GeoDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="soft-geo 多版引入指南">
          <div className="space-y-4 text-xs leading-relaxed text-[var(--sg-text-secondary)]">
            <p>目前場景版本包為 <strong className="text-[var(--sg-text-primary)]">{activeEdition.name}</strong>，可直接單獨匯入對應版本 CSS：</p>
            <pre className="rounded-[18px] bg-[var(--sg-bg-navy)] text-slate-100 p-4 overflow-x-auto text-[11px]">
              {`import 'soft-geo/tokens.css';\nimport '${activeEdition.importPath}';\nimport { SoftGeoProvider, BentoCard } from 'soft-geo';`}
            </pre>
            <p>也可以用 &lt;SoftGeoProvider edition=&quot;{edition}&quot; motion=&quot;{motion}&quot;&gt; 在執行期自由切換版型與動效。</p>
          </div>
        </GeoDrawer>

        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          commands={[
            { id: 'c1', category: 'View', label: '切換到「組件展示架」', hint: '1', onRun: () => setView('shelf') },
            { id: 'c2', category: 'View', label: '切換到「實戰模板預覽」', hint: '2', onRun: () => setView('templates') },
            { id: 'c3', category: 'View', label: '開啟「Tokens 字典」', hint: '3', onRun: () => setView('tokens') },
            ...SOFT_GEO_EDITIONS.map((ed) => ({
              id: `ed-${ed.id}`,
              category: 'Edition',
              label: `套用主題包：${ed.name}`,
              onRun: () => selectEdition(ed.id),
            })),
            { id: 'c4', category: 'Overlay', label: '開啟 Soft-Geo 1.5 版本歡迎視窗', onRun: () => setWelcomeOpen(true) },
            { id: 'c5', category: 'Overlay', label: '開啟 GeoModal 休憩彈窗', onRun: () => setModalOpen(true) },
            { id: 'c6', category: 'Overlay', label: '開啟安裝指南 Drawer', onRun: () => setDrawerOpen(true) },
          ]}
        />

        <SoftGeoWelcomeModal
          open={welcomeOpen}
          onClose={() => setWelcomeOpen(false)}
          version="1.5"
          edition={edition}
          onEditionChange={selectEdition}
          motion={motion}
          onMotionChange={setMotion}
          showOnStartup={showWelcomeOnStartup}
          onShowOnStartupChange={handleStartupPref}
          onQuickStart={() => setView('templates')}
        />

        {toastMsg && (
          <div className="fixed bottom-6 right-6 z-50 w-80">
            <ToastBanner variant="navy" message={toastMsg} actionLabel="關閉" onAction={() => setToastMsg(null)} />
          </div>
        )}
      </div>
    </SoftGeoProvider>
  );
};
