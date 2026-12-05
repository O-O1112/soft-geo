import React, { createContext, useContext, useEffect } from 'react';

export type SoftGeoEdition = 'focus' | 'creative' | 'night-ops' | 'wellness' | 'editorial';
export type SoftGeoMotion = 'elastic' | 'calm' | 'playful' | 'off';

export interface EditionMeta {
  id: SoftGeoEdition;
  name: string;
  tagline: string;
  scenario: string;
  defaultMotion: SoftGeoMotion;
  previewColors: [string, string, string];
  importPath: string;
}

export const SOFT_GEO_EDITIONS: EditionMeta[] = [
  {
    id: 'focus',
    name: 'Focus Studio',
    tagline: '柔霧雲白 × 深海夜藍',
    scenario: '桌面工具 · 專注控制台 · 儀表板',
    defaultMotion: 'elastic',
    previewColors: ['#F3F6FB', '#151D2E', '#3B5BFF'],
    importPath: 'soft-geo/packs/focus.css',
  },
  {
    id: 'creative',
    name: 'Creative Brand',
    tagline: '奶油暖白 × 珊瑚莓紫',
    scenario: '品牌官網 · 創意工作室 · Landing Page',
    defaultMotion: 'playful',
    previewColors: ['#FFFBF4', '#22163B', '#FF5D73'],
    importPath: 'soft-geo/packs/creative.css',
  },
  {
    id: 'night-ops',
    name: 'Night Ops',
    tagline: '深墨暗夜 × 霓虹青靛',
    scenario: 'AI 平台 · 數據監控 · 夜間開發者控制台',
    defaultMotion: 'elastic',
    previewColors: ['#0B101B', '#131B2E', '#818CF8'],
    importPath: 'soft-geo/packs/night-ops.css',
  },
  {
    id: 'wellness',
    name: 'Wellness',
    tagline: '鼠尾草綠 × 森林深墨',
    scenario: '健康紀錄 · 生活筆記 · 語言與教育應用',
    defaultMotion: 'calm',
    previewColors: ['#F2F7F4', '#16302B', '#10B981'],
    importPath: 'soft-geo/packs/wellness.css',
  },
  {
    id: 'editorial',
    name: 'Editorial Ink',
    tagline: '純淨冷白 × 曜石極簡',
    scenario: '技術文件 · 企業 SaaS 後台 · B2B 報表',
    defaultMotion: 'calm',
    previewColors: ['#F8FAFC', '#0F172A', '#2563EB'],
    importPath: 'soft-geo/packs/editorial.css',
  },
];

export const SOFT_GEO_MOTIONS: { id: SoftGeoMotion; label: string; desc: string }[] = [
  { id: 'elastic', label: '果凍 Elastic', desc: 'Q 彈過衝曲線與溫和律動' },
  { id: 'calm', label: '靜謐 Calm', desc: '低幅度慢呼吸，久看不累眼' },
  { id: 'playful', label: '玩味 Playful', desc: '高振幅跳躍、星徽旋轉與掃光' },
  { id: 'off', label: '靜態 Off', desc: '關閉主動位移與循環動畫' },
];

interface SoftGeoContextValue {
  edition: SoftGeoEdition;
  motion: SoftGeoMotion;
}

const SoftGeoContext = createContext<SoftGeoContextValue>({
  edition: 'focus',
  motion: 'elastic',
});

export interface SoftGeoProviderProps {
  edition?: SoftGeoEdition;
  motion?: SoftGeoMotion;
  applyToRoot?: boolean;
  children: React.ReactNode;
}

/** Provides edition theme & kinetic motion preset to the component tree and optional :root element. */
export const SoftGeoProvider: React.FC<SoftGeoProviderProps> = ({
  edition = 'focus',
  motion = 'elastic',
  applyToRoot = true,
  children,
}) => {
  useEffect(() => {
    if (!applyToRoot || typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-sg-edition', edition);
    document.documentElement.setAttribute('data-sg-motion', motion);
  }, [edition, motion, applyToRoot]);

  return (
    <SoftGeoContext.Provider value={{ edition, motion }}>
      <div data-sg-edition={edition} data-sg-motion={motion} className="contents">
        {children}
      </div>
    </SoftGeoContext.Provider>
  );
};

export function useSoftGeo(): SoftGeoContextValue {
  return useContext(SoftGeoContext);
}
