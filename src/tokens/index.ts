export interface SoftGeoTokenGroup {
  group: string;
  items: { name: string; cssVar: string; value: string; darkText?: boolean }[];
}

export const SOFT_GEO_TOKENS: SoftGeoTokenGroup[] = [
  {
    group: 'Surfaces & Borders',
    items: [
      { name: 'bg/canvas', cssVar: '--sg-bg-canvas', value: '#F3F6FB' },
      { name: 'bg/surface', cssVar: '--sg-bg-surface', value: '#FFFFFF' },
      { name: 'bg/subtle', cssVar: '--sg-bg-surface-subtle', value: '#F8FAFC' },
      { name: 'bg/navy', cssVar: '--sg-bg-navy', value: '#151D2E', darkText: true },
      { name: 'bg/navy-elevated', cssVar: '--sg-bg-navy-elevated', value: '#1E293B', darkText: true },
      { name: 'border/subtle', cssVar: '--sg-border-subtle', value: '#E2E8F0' },
    ],
  },
  {
    group: 'Brand & Semantic Accents',
    items: [
      { name: 'accent/azure', cssVar: '--sg-accent-azure', value: '#3B5BFF', darkText: true },
      { name: 'accent/indigo', cssVar: '--sg-accent-indigo', value: '#6E82FF', darkText: true },
      { name: 'accent/mint', cssVar: '--sg-accent-mint', value: '#2DD4BF' },
      { name: 'accent/coral', cssVar: '--sg-accent-coral', value: '#FB7185', darkText: true },
      { name: 'accent/amber', cssVar: '--sg-accent-amber', value: '#FBBF24' },
      { name: 'tint/azure', cssVar: '--sg-tint-azure', value: '#EAEFFF' },
    ],
  },
];

export const SOFT_GEO_RADII = [
  { token: '--sg-radius-sm', px: '12px', role: 'Inputs / Inner Tiles' },
  { token: '--sg-radius-md', px: '16px', role: 'Toasts / Sub-cards' },
  { token: '--sg-radius-lg', px: '24px', role: 'Compact Bento / Popovers' },
  { token: '--sg-radius-xl', px: '28px', role: 'Primary Bento Cards' },
  { token: '--sg-radius-2xl', px: '32px', role: 'Board / Shell Containers' },
  { token: '--sg-radius-pill', px: '999px', role: 'Buttons / Pills / Chips' },
] as const;

export const SOFT_GEO_FIGMA = {
  fileKey: '1Pszy0Kk7LFn0vNYvS0G2Y',
  fileUrl: 'https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y',
} as const;
