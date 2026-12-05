import React, { useEffect } from 'react';
import { cn } from '../utils/cn';
import { GeoAvatar, GeoIconButton, MascotCloud } from './geometry';

export type BentoSurface = 'light' | 'navy' | 'subtle';

export interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  surface?: BentoSurface;
  padding?: 'sm' | 'md' | 'lg';
}

const SURFACE_CLASS: Record<BentoSurface, string> = {
  light: 'bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] shadow-[var(--sg-shadow-bento)] border border-[var(--sg-border-subtle)]/70',
  navy: 'bg-[var(--sg-bg-navy)] text-[var(--sg-text-on-navy)] shadow-[var(--sg-shadow-navy)] border border-white/10',
  subtle: 'bg-[var(--sg-bg-surface-subtle)] text-[var(--sg-text-primary)] border border-[var(--sg-border-subtle)]',
};

const PAD_CLASS = { sm: 'p-4', md: 'p-6', lg: 'p-7' };

/** Primary rounded Soft-Geo Bento container with edition-aware radius and kinetic hover elevation. */
export const BentoCard: React.FC<BentoCardProps> = ({
  surface = 'light',
  padding = 'md',
  className,
  children,
  ...rest
}) => (
  <div
    className={cn(
      'rounded-[var(--sg-radius-card,28px)] sg-anim-card',
      SURFACE_CLASS[surface],
      PAD_CLASS[padding],
      className,
    )}
    {...rest}
  >
    {children}
  </div>
);

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  onRemove?: () => void;
  dotColor?: string;
}

/** Pill filter chip supporting active highlight and optional dismiss button. */
export const Chip: React.FC<ChipProps> = ({
  active = false,
  onRemove,
  dotColor,
  className,
  children,
  type = 'button',
  ...rest
}) => (
  <button
    type={type}
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer',
      active
        ? 'bg-[var(--sg-tint-azure)] border-[var(--sg-accent-azure)] text-[var(--sg-accent-azure)]'
        : 'bg-[var(--sg-bg-surface-subtle)] border-[var(--sg-border-subtle)] text-[var(--sg-text-secondary)] hover:border-slate-300',
      className,
    )}
    {...rest}
  >
    <span
      className="w-2 h-2 rounded-full shrink-0"
      style={{ backgroundColor: dotColor ?? (active ? '#3B5BFF' : '#FB7185') }}
    />
    <span>{children}</span>
    {onRemove && (
      <span
        role="button"
        aria-label="Remove chip"
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="ml-0.5 leading-none opacity-75 hover:opacity-100 font-bold"
      >
        ×
      </span>
    )}
  </button>
);

export interface GeoModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  children?: React.ReactNode;
}

/** Soft-Geo composite modal dialog with geometric pastel banner header and Escape dismiss. */
export const GeoModal: React.FC<GeoModalProps> = ({
  open,
  onClose,
  title,
  description,
  primaryLabel = '開始休息',
  secondaryLabel = '稍後',
  onPrimary,
  children,
}) => {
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#151D2E]/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-[28px] bg-[var(--sg-bg-surface)] shadow-[var(--sg-shadow-navy)] overflow-hidden border border-[var(--sg-border-subtle)] sg-anim-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-20 bg-[var(--sg-tint-azure)] flex items-center justify-around px-8">
          <span className="w-6 h-6 rounded-full bg-[var(--sg-accent-mint)]" />
          <span className="w-9 h-9 rounded-xl rotate-45 bg-[var(--sg-accent-azure)] flex items-center justify-center">
            <span className="w-3 h-3 rounded-full bg-white/50" />
          </span>
          <span className="w-5 h-5 rounded-md bg-[var(--sg-accent-coral)]" />
        </div>
        <div className="p-6 text-center space-y-3">
          <h3 className="text-lg font-bold text-[var(--sg-text-primary)]">{title}</h3>
          {description && <p className="text-xs text-[var(--sg-text-secondary)] leading-relaxed">{description}</p>}
          {children}
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-5 py-2 text-xs font-semibold bg-[var(--sg-bg-canvas)] text-[var(--sg-text-secondary)] hover:bg-slate-200 transition-colors cursor-pointer"
            >
              {secondaryLabel}
            </button>
            <button
              type="button"
              onClick={() => {
                onPrimary?.();
                onClose();
              }}
              className="rounded-full px-5 py-2 text-xs font-bold bg-[var(--sg-bg-navy)] text-white hover:opacity-95 transition-opacity cursor-pointer"
            >
              {primaryLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export interface GeoNavbarProps {
  brand?: string;
  items?: { id: string; label: string }[];
  activeId?: string;
  onSelect?: (id: string) => void;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  rightSlot?: React.ReactNode;
}

/** Pill-accent top navigation bar with Cloud mascot, links, search pill, and Avatar. */
export const GeoNavbar: React.FC<GeoNavbarProps> = ({
  brand = 'soft-geo',
  items = [
    { id: 'overview', label: '總覽' },
    { id: 'stats', label: '統計' },
    { id: 'rules', label: '規則' },
  ],
  activeId = 'overview',
  onSelect,
  searchValue = '',
  onSearchChange,
  rightSlot,
}) => (
  <header className="w-full rounded-[20px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] px-4 py-2.5 flex items-center justify-between gap-4 shadow-[var(--sg-shadow-bento)]">
    <div className="flex items-center gap-3 flex-wrap">
      <div className="flex items-center gap-2 pr-2">
        <MascotCloud size={30} mood="normal" />
        <span className="font-bold text-sm text-[var(--sg-text-primary)]">{brand}</span>
      </div>
      <nav className="flex items-center gap-1">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect?.(item.id)}
              className={cn(
                'rounded-full px-3 py-1 text-xs transition-colors cursor-pointer',
                active
                  ? 'bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)] font-bold'
                  : 'text-[var(--sg-text-secondary)] font-medium hover:bg-[var(--sg-bg-canvas)]',
              )}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
    <div className="flex items-center gap-2.5">
      {onSearchChange !== undefined ? (
        <input
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="搜尋..."
          className="rounded-full bg-[var(--sg-bg-canvas)] px-3.5 py-1.5 text-xs text-[var(--sg-text-primary)] placeholder:text-[var(--sg-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--sg-accent-azure)]/30 w-36"
        />
      ) : (
        <span className="rounded-full bg-[var(--sg-bg-canvas)] px-3.5 py-1.5 text-xs text-[var(--sg-text-muted)] hidden sm:inline-block">
          搜尋...
        </span>
      )}
      {rightSlot ?? <GeoAvatar shape="circle" size={32} status="protected" />}
    </div>
  </header>
);

export interface GeoSidebarRailProps {
  activeIndex?: number;
  onSelect?: (index: number) => void;
  items?: { label: string; icon?: React.ReactNode }[];
  className?: string;
}

/** Deep-navy vertical navigation rail with squircle icon tiles. */
export const GeoSidebarRail: React.FC<GeoSidebarRailProps> = ({
  activeIndex = 0,
  onSelect,
  items = [
    { label: '控制中心' },
    { label: '統計儀表' },
    { label: '專注規則' },
    { label: '系統設定' },
  ],
  className,
}) => (
  <aside
    className={cn(
      'w-[68px] rounded-[24px] bg-[var(--sg-bg-navy)] py-3.5 px-2.5 flex flex-col items-center justify-between gap-4 shadow-[var(--sg-shadow-navy)] shrink-0',
      className,
    )}
  >
    <div className="flex flex-col items-center gap-2">
      <MascotCloud size={34} mood="normal" />
      <div className="h-px w-8 bg-white/10 my-1" />
      {items.map((it, idx) => {
        const active = idx === activeIndex;
        return (
          <button
            key={it.label}
            type="button"
            title={it.label}
            aria-label={it.label}
            onClick={() => onSelect?.(idx)}
            className={cn(
              'w-10 h-9 rounded-[14px] flex items-center justify-center transition-colors cursor-pointer',
              active ? 'bg-[var(--sg-accent-azure)] text-white' : 'bg-[var(--sg-bg-navy-elevated)] text-slate-400 hover:text-white',
            )}
          >
            {it.icon ?? (
              <span
                className={cn('w-3 h-3 bg-current', idx === 1 ? 'rounded-full' : 'rounded-[4px]')}
              />
            )}
          </button>
        );
      })}
    </div>
    <GeoAvatar shape="squircle" size={36} status="azure" />
  </aside>
);

export interface GeoTabsProps {
  tabs: { id: string; label: string }[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

/** Elevated-pill tab group inside canvas track. */
export const GeoTabs: React.FC<GeoTabsProps> = ({ tabs, activeId, onChange, className }) => (
  <div
    role="tablist"
    className={cn('inline-flex items-center rounded-full bg-[var(--sg-bg-canvas)] p-1 gap-1', className)}
  >
    {tabs.map((tab) => {
      const active = tab.id === activeId;
      return (
        <button
          key={tab.id}
          role="tab"
          aria-selected={active}
          type="button"
          onClick={() => onChange(tab.id)}
          className={cn(
            'rounded-full px-4 py-1.5 text-xs transition-all cursor-pointer',
            active
              ? 'bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] font-bold shadow-xs'
              : 'text-[var(--sg-text-secondary)] font-medium hover:text-[var(--sg-text-primary)]',
          )}
        >
          {tab.label}
        </button>
      );
    })}
  </div>
);

export interface GeoBreadcrumbsProps {
  items: { label: string; onClick?: () => void }[];
  className?: string;
}

/** Pill breadcrumb trail highlighting the active current crumb in Electric Azure. */
export const GeoBreadcrumbs: React.FC<GeoBreadcrumbsProps> = ({ items, className }) => (
  <nav
    aria-label="Breadcrumb"
    className={cn(
      'inline-flex items-center gap-2 rounded-full bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] px-3.5 py-1.5 text-[11px]',
      className,
    )}
  >
    {items.map((item, idx) => {
      const last = idx === items.length - 1;
      return (
        <React.Fragment key={item.label}>
          {idx > 0 && <span className="text-[var(--sg-text-muted)]">/</span>}
          <button
            type="button"
            disabled={!item.onClick}
            onClick={item.onClick}
            className={cn(
              last ? 'font-bold text-[var(--sg-accent-azure)]' : 'font-medium text-[var(--sg-text-secondary)]',
              item.onClick && 'hover:underline cursor-pointer',
            )}
          >
            {item.label}
          </button>
        </React.Fragment>
      );
    })}
  </nav>
);

export { GeoIconButton };
