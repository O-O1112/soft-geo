import React, { useEffect, useId, useState } from 'react';
import { SOFT_GEO_FIGMA } from '../tokens';
import { cn } from '../utils/cn';
import { ButtonPill, CheckboxControl } from './controls';
import { SOFT_GEO_EDITIONS, SOFT_GEO_MOTIONS, SoftGeoEdition, SoftGeoMotion } from './motion';
import { GeoTabs } from './surfaces';

export type VersionSplashVariant = 'story' | 'vector' | 'neon';

export const VERSION_SPLASH_VARIANTS: { id: VersionSplashVariant; label: string }[] = [
  { id: 'story', label: '幾何群島 × 鋼筆' },
  { id: 'vector', label: '極簡鋼筆留白' },
  { id: 'neon', label: '霓虹流光撞色' },
];

export interface VersionSplashBannerProps {
  version?: string;
  variant?: VersionSplashVariant;
  onVariantChange?: (variant: VersionSplashVariant) => void;
  allowVariantSwitch?: boolean;
  editionLabel?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Wide Inkscape-inspired vector splash banner with sculptural oversized version typography (`1.5`).
 */
export const VersionSplashBanner: React.FC<VersionSplashBannerProps> = ({
  version = '1.5',
  variant: controlledVariant,
  onVariantChange,
  allowVariantSwitch = false,
  editionLabel = 'SOFT-GEO DESIGN SYSTEM',
  subtitle = '5 Editions · 4 Kinetic Presets · Vector Bento',
  className,
}) => {
  const [internalVariant, setInternalVariant] = useState<VersionSplashVariant>('story');
  const variant = controlledVariant ?? internalVariant;
  const uid = useId().replace(/:/g, '');

  const handleSelectVariant = (next: VersionSplashVariant) => {
    if (!controlledVariant) setInternalVariant(next);
    onVariantChange?.(next);
  };

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden select-none',
        variant === 'vector' ? 'bg-[#F8E5CA]' : 'bg-[#0E172A]',
        className,
      )}
    >
      {/* ==================== Variant 1: Story Islands + Pen Vector (Default) ==================== */}
      {variant === 'story' && (
        <svg viewBox="0 0 920 280" className="w-full aspect-[920/280] min-h-[215px] max-h-[345px] block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0D162B" />
              <stop offset="52%" stopColor="#1A2C54" />
              <stop offset="100%" stopColor="#164E63" />
            </linearGradient>
            <linearGradient id={`${uid}-wave1`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#3B5BFF" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id={`${uid}-num`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF7ED" />
              <stop offset="42%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#FB7185" />
            </linearGradient>
            <linearGradient id={`${uid}-frame`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.92" />
            </linearGradient>
          </defs>

          <rect width="920" height="280" fill={`url(#${uid}-sky)`} />

          {/* Ambient Bento & Planet Spheres */}
          <circle cx="150" cy="48" r="95" fill="#3B5BFF" fillOpacity="0.18" />
          <circle cx="760" cy="58" r="120" fill="#2DD4BF" fillOpacity="0.16" />
          <circle cx="480" cy="245" r="145" fill="#FB7185" fillOpacity="0.14" />

          {/* Layered Ocean / Bento Ridges */}
          <path d="M0 198 C135 162, 260 225, 420 190 C585 152, 725 220, 920 175 L920 280 L0 280 Z" fill={`url(#${uid}-wave1)`} />
          <path d="M0 228 C190 250, 355 198, 550 226 C720 250, 825 210, 920 225 L920 280 L0 280 Z" fill="#0F172A" fillOpacity="0.72" />

          {/* Flowing Bezier Pen Path & Inkscape Vector Control Nodes */}
          <path
            d="M46 196 C150 96, 290 232, 438 118 C510 62, 576 92, 620 132"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M46 164 C168 232, 286 78, 466 154"
            fill="none"
            stroke="#5EEAD4"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          {/* Tangent Handle Line + Diamond Control Points */}
          <line x1="210" y1="68" x2="365" y2="112" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="210" cy="68" r="5" fill="#0F172A" stroke="#5EEAD4" strokeWidth="2.5" />
          <circle cx="365" cy="112" r="5" fill="#0F172A" stroke="#5EEAD4" strokeWidth="2.5" />
          <rect x="282" y="84" width="12" height="12" rx="3" transform="rotate(45 288 90)" fill="#FB7185" stroke="#FFFFFF" strokeWidth="2" />

          {/* Vector Fountain Pen Nib Accent */}
          <g transform="translate(414, 72) rotate(-24)">
            <path d="M22 0 L42 36 L29 52 L15 52 L2 36 Z" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="22" y1="0" x2="22" y2="27" stroke="#3B5BFF" strokeWidth="2.5" />
            <circle cx="22" cy="29" r="3.5" fill="#3B5BFF" />
            <rect x="13" y="52" width="18" height="10" rx="3" fill="#FBBF24" />
          </g>

          {/* Soft-Geo MascotCloud Companion in Bento Medallion */}
          <g transform="translate(76, 68)">
            <rect x="0" y="0" width="134" height="124" rx="34" fill="#FFFFFF" fillOpacity="0.11" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" />
            <g transform="translate(19, 21)">
              <path
                d="M24 72C11.8497 72 2 62.1503 2 50C2 39.2 9.8 30.2 20.1 28.4C23.5 14.5 36.1 4 51 4C68.6731 4 83 18.3269 83 36C83 36.5 83 37 82.9 37.5C89.9 40.3 94 47.1 94 55C94 64.3888 86.3888 72 77 72H24Z"
                fill="#FFFFFF"
              />
              <path d="M33 44C35 39.5 41 39.5 43 44" stroke="#151D2E" strokeWidth="4" strokeLinecap="round" />
              <path d="M53 44C55 39.5 61 39.5 63 44" stroke="#151D2E" strokeWidth="4" strokeLinecap="round" />
              <path d="M44 54C46.5 57 50.5 57 53 54" stroke="#3B5BFF" strokeWidth="3.2" strokeLinecap="round" />
            </g>
            {/* Orbiting mini star & hex */}
            <circle cx="118" cy="18" r="7" fill="#FBBF24" />
            <rect x="-8" y="96" width="18" height="18" rx="6" transform="rotate(-14 1 105)" fill="#2DD4BF" />
          </g>

          {/* Sparkles */}
          <path d="M320 42 L324 51 L333 55 L324 59 L320 68 L316 59 L307 55 L316 51 Z" fill="#FDE68A" />
          <circle cx="515" cy="195" r="5" fill="#2DD4BF" fillOpacity="0.85" />

          {/* GIANT Version 1.5 Hero Sculpture Card (Right Focal Anchor) */}
          <g transform="translate(534, 24)">
            <rect x="0" y="0" width="352" height="232" rx="34" fill={`url(#${uid}-frame)`} stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" />
            {/* Bento Node Corner Accents */}
            <circle cx="24" cy="24" r="5" fill="#2DD4BF" />
            <circle cx="42" cy="24" r="5" fill="#FB7185" />
            <circle cx="60" cy="24" r="5" fill="#FBBF24" />
            <text
              x="82"
              y="28"
              fill="#CBD5E1"
              fontSize="11.5"
              fontWeight="800"
              letterSpacing="2.4"
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              {editionLabel}
            </text>

            {/* Extruded shadow + GIANT sculptural Version Numeral */}
            <text
              x="180"
              y="162"
              textAnchor="middle"
              fill="#020617"
              fillOpacity="0.65"
              fontSize="132"
              fontWeight="900"
              letterSpacing="-5"
              fontFamily="'Segoe UI Black', 'Arial Black', Georgia, serif"
            >
              {version}
            </text>
            <text
              x="175"
              y="156"
              textAnchor="middle"
              fill={`url(#${uid}-num)`}
              stroke="#FFFFFF"
              strokeOpacity="0.32"
              strokeWidth="1.5"
              fontSize="132"
              fontWeight="900"
              letterSpacing="-5"
              fontFamily="'Segoe UI Black', 'Arial Black', Georgia, serif"
            >
              {version}
            </text>

            {/* Bottom pill tag inside emblem */}
            <rect x="18" y="182" width="316" height="30" rx="15" fill="#3B5BFF" />
            <text
              x="176"
              y="201"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10.8"
              fontWeight="800"
              letterSpacing="1.1"
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              {subtitle}
            </text>
          </g>
        </svg>
      )}

      {/* ==================== Variant 2: Minimalist Vector Ink & Cream (Fig 3 Style) ==================== */}
      {variant === 'vector' && (
        <svg viewBox="0 0 920 280" className="w-full aspect-[920/280] min-h-[215px] max-h-[345px] block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="920" height="280" fill="#FFFBF4" />
          <rect width="340" height="280" fill="#F8DEC0" />
          <line x1="0" y1="242" x2="920" y2="242" stroke="#151D2E" strokeWidth="2.5" />

          {/* Left Monogram + Pen Silhouette */}
          <g transform="translate(32, 26)">
            <rect x="0" y="0" width="44" height="44" rx="14" fill="#151D2E" />
            <path d="M13 30C9 30 6 27 6 23C6 19.5 8.5 16.6 12 16C13.1 11.4 17.2 8 22 8C27.8 8 32.5 12.7 32.5 18.5C32.5 18.7 32.5 18.8 32.5 19C34.8 19.9 36.2 22.1 36.2 24.7C36.2 27.8 33.7 30 30.6 30H13Z" fill="#FFFFFF" />
            <text x="58" y="21" fill="#151D2E" fontSize="22" fontWeight="900" letterSpacing="1.4" fontFamily="Georgia, serif">
              SOFT-GEO
            </text>
            <text x="58" y="40" fill="#475569" fontSize="13" fontStyle="italic" fontFamily="Georgia, serif">
              Design System · Compose Freely.
            </text>
          </g>

          {/* Stylised Pen Bearer carrying giant fountain nib (Inkscape tribute) */}
          <g transform="translate(88, 128)">
            <line x1="0" y1="88" x2="215" y2="-10" stroke="#151D2E" strokeWidth="14" strokeLinecap="round" />
            <path d="M210 -12 L248 -28 L225 4 Z" fill="#151D2E" />
            <circle cx="215" cy="-10" r="4" fill="#FFFBF4" />
            <circle cx="78" cy="18" r="14" fill="#151D2E" />
            <path d="M62 42 L95 42 L104 88 L56 88 Z" fill="#151D2E" />
            <rect x="64" y="88" width="11" height="26" rx="4" fill="#151D2E" />
            <rect x="85" y="88" width="11" height="26" rx="4" fill="#151D2E" />
          </g>

          {/* Flourishing Vector Sprout & Bezier Curves */}
          <g stroke="#151D2E" fill="none" strokeLinecap="round">
            <path d="M430 242 C430 170, 435 120, 425 56" strokeWidth="2.5" />
            <path d="M428 164 C382 148, 368 106, 396 86 C416 72, 424 106, 405 110" strokeWidth="2.2" />
            <path d="M430 132 C475 112, 495 72, 468 54 C448 40, 442 74, 460 78" strokeWidth="2.2" />
            <path d="M430 198 C508 188, 534 114, 586 122 C634 130, 616 196, 672 204" strokeWidth="2" strokeDasharray="5 5" />
          </g>
          <circle cx="586" cy="122" r="5" fill="#3B5BFF" stroke="#151D2E" strokeWidth="2" />
          <rect x="420" y="50" width="10" height="10" rx="2" fill="#2DD4BF" stroke="#151D2E" strokeWidth="2" />

          {/* GIANT Monochrome-Navy Sculpted 1.5 */}
          <text
            x="768"
            y="188"
            textAnchor="middle"
            fill="#F1D6B6"
            fontSize="158"
            fontWeight="900"
            letterSpacing="-7"
            fontFamily="Georgia, serif"
          >
            {version}
          </text>
          <text
            x="762"
            y="182"
            textAnchor="middle"
            fill="#151D2E"
            fontSize="158"
            fontWeight="900"
            letterSpacing="-7"
            fontFamily="Georgia, serif"
          >
            {version}
          </text>
          <text
            x="762"
            y="222"
            textAnchor="middle"
            fill="#3B5BFF"
            fontSize="13"
            fontWeight="800"
            letterSpacing="3"
            fontFamily="system-ui, sans-serif"
          >
            {editionLabel}
          </text>
        </svg>
      )}

      {/* ==================== Variant 3: High-Contrast Neon Energy (Fig 2 Style) ==================== */}
      {variant === 'neon' && (
        <svg viewBox="0 0 920 280" className="w-full aspect-[920/280] min-h-[215px] max-h-[345px] block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-neonbg`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="55%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <rect width="920" height="280" fill={`url(#${uid}-neonbg)`} />

          {/* Dynamic Speed Diagonal Ribbons */}
          <polygon points="0,190 920,40 920,96 0,248" fill="#151D2E" fillOpacity="0.88" />
          <polygon points="0,256 920,108 920,132 0,280" fill="#FDE68A" fillOpacity="0.9" />
          <polygon points="480,0 920,0 920,280 310,280" fill="#0F172A" fillOpacity="0.28" />

          {/* Concentric Neon Geometry Orbits */}
          <circle cx="520" cy="140" r="108" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2.5" strokeDasharray="10 8" />
          <circle cx="520" cy="140" r="76" fill="#151D2E" fillOpacity="0.72" stroke="#2DD4BF" strokeWidth="4" />
          <g transform="translate(472, 98)">
            <path
              d="M24 72C11.8497 72 2 62.1503 2 50C2 39.2 9.8 30.2 20.1 28.4C23.5 14.5 36.1 4 51 4C68.6731 4 83 18.3269 83 36C83 36.5 83 37 82.9 37.5C89.9 40.3 94 47.1 94 55C94 64.3888 86.3888 72 77 72H24Z"
              fill="#FFFFFF"
            />
            <rect x="34" y="40" width="6" height="12" rx="3" fill="#151D2E" />
            <rect x="54" y="40" width="6" height="12" rx="3" fill="#151D2E" />
          </g>

          {/* GIANT Left Bold Version Block */}
          <text
            x="48"
            y="148"
            fill="#151D2E"
            fontSize="148"
            fontWeight="900"
            letterSpacing="-6"
            fontFamily="'Segoe UI Black', 'Arial Black', sans-serif"
          >
            {version}
          </text>
          <text
            x="42"
            y="142"
            fill="#FFFFFF"
            stroke="#151D2E"
            strokeWidth="3"
            fontSize="148"
            fontWeight="900"
            letterSpacing="-6"
            fontFamily="'Segoe UI Black', 'Arial Black', sans-serif"
          >
            {version}
          </text>
          <rect x="42" y="158" width="292" height="26" rx="13" fill="#151D2E" stroke="#FDE68A" strokeOpacity="0.4" strokeWidth="1.2" />
          <text
            x="188"
            y="175"
            textAnchor="middle"
            fill="#FEF3C7"
            fontSize="12"
            fontWeight="800"
            letterSpacing="2"
            fontFamily="system-ui, sans-serif"
          >
            {editionLabel} · KINETICS
          </text>
        </svg>
      )}

      {/* Interactive Style Switcher Pills (Top-Left or Floating cleanly) */}
      {allowVariantSwitch && (
        <div className="absolute bottom-3 left-3 z-10 inline-flex flex-wrap items-center gap-1.5 rounded-full bg-[#0F172A]/75 backdrop-blur-md border border-white/15 p-1">
          {VERSION_SPLASH_VARIANTS.map((item) => {
            const active = variant === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectVariant(item.id)}
                className={cn(
                  'rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer',
                  active ? 'bg-white text-[#151D2E]' : 'text-slate-200 hover:text-white',
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export interface SoftGeoWelcomeModalProps {
  open: boolean;
  onClose: () => void;
  version?: string;
  initialVariant?: VersionSplashVariant;
  edition: SoftGeoEdition;
  onEditionChange: (edition: SoftGeoEdition) => void;
  motion: SoftGeoMotion;
  onMotionChange: (motion: SoftGeoMotion) => void;
  showOnStartup?: boolean;
  onShowOnStartupChange?: (checked: boolean) => void;
  onQuickStart?: (edition: SoftGeoEdition) => void;
  primaryActionLabel?: string;
  repoUrl?: string;
  figmaUrl?: string;
  extraSettingsSlot?: React.ReactNode;
}

const STARTER_PRESETS: { id: SoftGeoEdition; title: string; desc: string }[] = [
  { id: 'focus', title: 'Focus Studio · 專注控制台', desc: '雲霧淺底與夜藍對比卡片，適合本地工具與工作效率台。' },
  { id: 'night-ops', title: 'Night Ops · AI 與夜間數據面板', desc: '深墨暗夜底色配霓虹青靛強調色，長時間盯盤不刺眼。' },
  { id: 'creative', title: 'Creative Brand · 品牌官網展示', desc: '暖白奶油配珊瑚與彈性回饋動效，呈現潮流設計質感。' },
  { id: 'editorial', title: 'Editorial Ink · 技術文件與後台', desc: '冷白高清晰排版節奏，聚焦文件閱讀與系統配置。' },
];

/**
 * Full Inkscape-inspired 3-tab Welcome & Version Release Dialog powered by Soft-Geo tokens.
 */
export const SoftGeoWelcomeModal: React.FC<SoftGeoWelcomeModalProps> = ({
  open,
  onClose,
  version = '1.5',
  initialVariant = 'story',
  edition,
  onEditionChange,
  motion,
  onMotionChange,
  showOnStartup = true,
  onShowOnStartupChange,
  onQuickStart,
  primaryActionLabel = '進入展示站',
  repoUrl = 'https://github.com/O-O1112/soft-geo',
  figmaUrl = SOFT_GEO_FIGMA.fileUrl,
  extraSettingsSlot,
}) => {
  const [tab, setTab] = useState<'setup' | 'about' | 'start'>('setup');
  const [variant, setVariant] = useState<VersionSplashVariant>(initialVariant);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1120]/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Soft-Geo ${version} Welcome`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[780px] rounded-[28px] bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] shadow-[var(--sg-shadow-navy)] border border-[var(--sg-border-subtle)] overflow-hidden sg-anim-pop flex flex-col"
      >
        {/* Top Illustrated Banner with GIANT version sculpture & close button */}
        <div className="relative">
          <VersionSplashBanner
            version={version}
            variant={variant}
            onVariantChange={setVariant}
            allowVariantSwitch
            editionLabel={`SOFT-GEO · VERSION ${version}`}
            subtitle="5 EDITIONS · 4 KINETICS · BENTO SYSTEM"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉歡迎視窗"
            className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-[#0F172A]/65 hover:bg-[#0F172A]/85 text-white text-xs font-bold flex items-center justify-center border border-white/20 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* 3-Tab Sub-Navigation Strip */}
        <div className="px-6 py-3 bg-[var(--sg-bg-canvas)] border-b border-[var(--sg-border-subtle)] flex items-center justify-between gap-3 flex-wrap">
          <GeoTabs
            activeId={tab}
            onChange={(id) => setTab(id as 'setup' | 'about' | 'start')}
            tabs={[
              { id: 'setup', label: '快速設定' },
              { id: 'about', label: `關於 ${version}` },
              { id: 'start', label: '開始創作' },
            ]}
          />
          <span className="text-xs font-bold text-[var(--sg-text-secondary)]">
            Soft-Geo UI/UX · Release {version}
          </span>
        </div>

        {/* Tab Body */}
        <div className="p-6 space-y-5 min-h-[250px] max-h-[48vh] overflow-y-auto">
          {tab === 'setup' && (
            <div className="space-y-4 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-bold">場景主題外觀 (Edition Pack)</div>
                  <div className="text-xs text-[var(--sg-text-secondary)]">切換後即時套用對應色板、圓角階層與對比度</div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SOFT_GEO_EDITIONS.map((ed) => {
                    const active = ed.id === edition;
                    return (
                      <button
                        key={ed.id}
                        type="button"
                        onClick={() => {
                          onEditionChange(ed.id);
                          onMotionChange(ed.defaultMotion);
                        }}
                        className={cn(
                          'rounded-full px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 border cursor-pointer transition-colors',
                          active
                            ? 'bg-[var(--sg-accent-azure)] border-[var(--sg-accent-azure)] text-white'
                            : 'bg-[var(--sg-bg-canvas)] border-[var(--sg-border-subtle)] text-[var(--sg-text-primary)]',
                        )}
                      >
                        <span className="w-2.5 h-2.5 rounded-full border border-white/70" style={{ backgroundColor: ed.previewColors[2] }} />
                        <span>{ed.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[var(--sg-border-subtle)] pt-4">
                <div>
                  <div className="font-bold">幾何物理動效 (Motion Preset)</div>
                  <div className="text-xs text-[var(--sg-text-secondary)]">選擇 Elastic 彈性回彈、Playful 輕快跳躍或極簡靜止</div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SOFT_GEO_MOTIONS.map((m) => {
                    const active = m.id === motion;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onMotionChange(m.id)}
                        className={cn(
                          'rounded-full px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors',
                          active
                            ? 'bg-[var(--sg-bg-navy)] text-white'
                            : 'bg-[var(--sg-bg-canvas)] text-[var(--sg-text-secondary)] hover:text-[var(--sg-text-primary)]',
                        )}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {extraSettingsSlot && (
                <div className="border-t border-[var(--sg-border-subtle)] pt-4">{extraSettingsSlot}</div>
              )}
            </div>
          )}

          {tab === 'about' && (
            <div className="space-y-4 text-sm leading-relaxed">
              <p className="text-[var(--sg-text-secondary)]">
                <strong className="text-[var(--sg-text-primary)]">Soft-Geo {version}</strong> 延續「柔霧幾何 Bento 卡片 × 可切換場景包」設計語言，本次正式納入版本藝術歡迎系統與巨型版本識別徽章，讓桌面端與網頁應用具備像經典創意軟體般的啟動儀式感。
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[20px] bg-[var(--sg-bg-canvas)] border border-[var(--sg-border-subtle)] p-4 hover:border-[var(--sg-accent-azure)] transition-colors block"
                >
                  <div className="font-bold text-[var(--sg-text-primary)]">GitHub 開源套件庫 ↗</div>
                  <div className="text-xs text-[var(--sg-text-secondary)] mt-1">
                    npx CLI 零設定初始化、純 CSS Drop-In 與完整 React 組件匯出
                  </div>
                </a>
                <a
                  href={figmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[20px] bg-[var(--sg-bg-canvas)] border border-[var(--sg-border-subtle)] p-4 hover:border-[var(--sg-accent-azure)] transition-colors block"
                >
                  <div className="font-bold text-[var(--sg-text-primary)]">Figma 設計規範母版 ↗</div>
                  <div className="text-xs text-[var(--sg-text-secondary)] mt-1">
                    29 組 Bento 元件庫、100 個 Variants 與完整 CSS Tokens 對應
                  </div>
                </a>
              </div>
            </div>
          )}

          {tab === 'start' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STARTER_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    onEditionChange(preset.id);
                    onQuickStart?.(preset.id);
                    onClose();
                  }}
                  className="rounded-[20px] bg-[var(--sg-bg-canvas)] border border-[var(--sg-border-subtle)] p-4 text-left hover:border-[var(--sg-accent-azure)] transition-colors cursor-pointer"
                >
                  <div className="text-sm font-bold text-[var(--sg-text-primary)]">{preset.title}</div>
                  <div className="text-xs text-[var(--sg-text-secondary)] mt-1">{preset.desc}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Footer Row matching reference layout */}
        <div className="px-6 py-4 bg-[var(--sg-bg-canvas)] border-t border-[var(--sg-border-subtle)] flex items-center justify-between gap-4">
          {onShowOnStartupChange ? (
            <CheckboxControl
              checked={showOnStartup}
              onChange={onShowOnStartupChange}
              label="每次啟動時顯示"
            />
          ) : (
            <span className="text-xs font-medium text-[var(--sg-text-secondary)]">
              MIT Open Source · Soft-Geo {version}
            </span>
          )}
          <ButtonPill variant="primary" onClick={onClose}>
            {primaryActionLabel}
          </ButtonPill>
        </div>
      </div>
    </div>
  );
};
