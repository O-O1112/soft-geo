import React, { useEffect, useState } from 'react';
import { cn } from '../utils/cn';
import { GeoShape, GeoShapeKind } from './geometry';
import { StatusPill, StatusTone } from './data';
import { ButtonPill } from './controls';

/* ==================== 1. GeoAccordion ==================== */
export interface AccordionItem {
  id: string;
  title: string;
  badge?: string;
  shape?: GeoShapeKind;
  content: React.ReactNode;
}

export interface GeoAccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
}

/** Collapsible Soft-Geo Bento accordion panels with geometric leading badges. */
export const GeoAccordion: React.FC<GeoAccordionProps> = ({ items, defaultOpenId }) => {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="space-y-2.5 w-full">
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div
            key={item.id}
            className="rounded-[20px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] overflow-hidden transition-shadow shadow-[var(--sg-shadow-bento)]"
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
              className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--sg-bg-surface-subtle)] transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <GeoShape shape={item.shape ?? 'squircle'} size={24} />
                <span className="text-xs font-bold text-[var(--sg-text-primary)]">{item.title}</span>
                {item.badge && (
                  <span className="rounded-full bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)] px-2 py-0.5 text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
              </div>
              <span
                className={cn(
                  'w-6 h-6 rounded-full bg-[var(--sg-bg-canvas)] flex items-center justify-center text-xs text-[var(--sg-text-secondary)] transition-transform',
                  open && 'rotate-180',
                )}
              >
                ▾
              </span>
            </button>
            {open && (
              <div className="px-4 pb-3.5 pt-1 text-xs text-[var(--sg-text-secondary)] border-t border-[var(--sg-border-subtle)]/60">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ==================== 2. GeoDrawer / BottomSheet ==================== */
export interface GeoDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  placement?: 'right' | 'bottom';
  children: React.ReactNode;
}

/** Slide-over side Drawer or mobile BottomSheet with soft pill handle. */
export const GeoDrawer: React.FC<GeoDrawerProps> = ({
  open,
  onClose,
  title,
  placement = 'right',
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
      className="fixed inset-0 z-50 bg-[#151D2E]/40 backdrop-blur-xs flex"
      style={{ justifyContent: placement === 'right' ? 'flex-end' : 'center', alignItems: placement === 'bottom' ? 'flex-end' : 'stretch' }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'bg-[var(--sg-bg-surface)] shadow-[var(--sg-shadow-navy)] p-6 flex flex-col gap-4',
          placement === 'right'
            ? 'w-full max-w-sm h-full rounded-l-[28px] sg-anim-drawer-right'
            : 'w-full max-w-lg rounded-t-[32px] max-h-[82vh] sg-anim-drawer-bottom',
        )}
      >
        {placement === 'bottom' && <span className="w-12 h-1.5 rounded-full bg-[var(--sg-border-subtle)] mx-auto" />}
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[var(--sg-text-primary)]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[var(--sg-bg-canvas)] text-[var(--sg-text-secondary)] font-bold text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-auto">{children}</div>
      </div>
    </div>
  );
};

/* ==================== 3. CommandPalette (Cmd+K) ==================== */
export interface CommandItem {
  id: string;
  label: string;
  hint?: string;
  category?: string;
  onRun: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: CommandItem[];
}

/** Interactive spotlight Command Palette (Cmd+K) with instant filter and Kbd pills. */
export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, commands }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      (c.category ?? '').toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#151D2E]/50 backdrop-blur-xs flex items-start justify-center pt-24 px-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-[26px] bg-[var(--sg-bg-navy)] text-white shadow-[var(--sg-shadow-navy)] border border-white/10 overflow-hidden sg-anim-pop"
      >
        <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--sg-accent-mint)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="輸入指令或搜尋組件..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
          />
          <kbd className="rounded-full bg-[var(--sg-bg-navy-elevated)] px-2.5 py-0.5 text-[10px] font-bold text-slate-300">
            ESC
          </kbd>
        </div>
        <div className="p-2 max-h-64 overflow-auto space-y-1">
          {filtered.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400">找不到符合的指令</div>
          ) : (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                onClick={() => {
                  cmd.onRun();
                  onClose();
                }}
                className="w-full rounded-[14px] px-3 py-2 flex items-center justify-between text-left hover:bg-[var(--sg-bg-navy-elevated)] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  {cmd.category && (
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-[var(--sg-accent-mint)] font-bold">
                      {cmd.category}
                    </span>
                  )}
                  <span className="text-xs font-medium">{cmd.label}</span>
                </div>
                {cmd.hint && (
                  <kbd className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-slate-300">
                    {cmd.hint}
                  </kbd>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* ==================== 4. BentoTable & GeoPagination ==================== */
export interface BentoTableRow {
  id: string;
  name: string;
  category: string;
  duration: string;
  tone: StatusTone;
  status: string;
}

/** Rounded Bento data table with tabular durations and status pills. */
export const BentoTable: React.FC<{ rows: BentoTableRow[] }> = ({ rows }) => (
  <div className="rounded-[24px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] overflow-hidden shadow-[var(--sg-shadow-bento)] w-full">
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="bg-[var(--sg-bg-surface-subtle)] text-[11px] font-bold text-[var(--sg-text-secondary)]">
          <th className="py-2.5 px-4">程式 / 規則名稱</th>
          <th className="py-2.5 px-3">分類</th>
          <th className="py-2.5 px-3">今日累積</th>
          <th className="py-2.5 px-4 text-right">狀態</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[var(--sg-border-subtle)]/70 text-xs">
        {rows.map((r) => (
          <tr key={r.id} className="hover:bg-[var(--sg-bg-canvas)]/60 transition-colors">
            <td className="py-2.5 px-4 font-bold text-[var(--sg-text-primary)]">{r.name}</td>
            <td className="py-2.5 px-3 text-[var(--sg-text-secondary)]">{r.category}</td>
            <td className="py-2.5 px-3 sg-tabular font-semibold text-[var(--sg-text-primary)]">{r.duration}</td>
            <td className="py-2.5 px-4 text-right">
              <StatusPill tone={r.tone} label={r.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Circular pill pagination control. */
export const GeoPagination: React.FC<{
  totalPages: number;
  currentPage: number;
  onChange: (page: number) => void;
}> = ({ totalPages, currentPage, onChange }) => (
  <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-1">
    <button
      type="button"
      disabled={currentPage <= 1}
      onClick={() => onChange(currentPage - 1)}
      className="w-7 h-7 rounded-full text-xs font-bold text-[var(--sg-text-secondary)] disabled:opacity-35 hover:bg-[var(--sg-bg-canvas)] cursor-pointer"
    >
      ‹
    </button>
    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
      const act = p === currentPage;
      return (
        <button
          key={p}
          type="button"
          aria-label={`Page ${p}`}
          onClick={() => onChange(p)}
          className={cn(
            'w-7 h-7 rounded-full text-xs font-bold sg-tabular transition-colors cursor-pointer',
            act ? 'bg-[var(--sg-bg-navy)] text-white' : 'text-[var(--sg-text-secondary)] hover:bg-[var(--sg-bg-canvas)]',
          )}
        >
          {p}
        </button>
      );
    })}
    <button
      type="button"
      disabled={currentPage >= totalPages}
      onClick={() => onChange(currentPage + 1)}
      className="w-7 h-7 rounded-full text-xs font-bold text-[var(--sg-text-secondary)] disabled:opacity-35 hover:bg-[var(--sg-bg-canvas)] cursor-pointer"
    >
      ›
    </button>
  </div>
);

/* ==================== 5. GeoTimeline ==================== */
export interface TimelineNode {
  time: string;
  title: string;
  detail?: string;
  shape?: GeoShapeKind;
}

/** Vertical dashed timeline paired with geometric milestone nodes. */
export const GeoTimeline: React.FC<{ items: TimelineNode[] }> = ({ items }) => (
  <div className="space-y-4">
    {items.map((item, idx) => (
      <div key={`${item.time}-${idx}`} className="flex gap-3">
        <div className="flex flex-col items-center">
          <GeoShape shape={item.shape ?? (idx === 0 ? 'star' : idx === items.length - 1 ? 'hex' : 'circle')} size={24} />
          {idx < items.length - 1 && (
            <span className="w-px flex-1 border-l-2 border-dashed border-[var(--sg-border-subtle)] my-1" />
          )}
        </div>
        <div className="pb-2">
          <div className="flex items-center gap-2">
            <span className="sg-tabular text-[11px] font-bold text-[var(--sg-accent-azure)]">{item.time}</span>
            <span className="text-xs font-bold text-[var(--sg-text-primary)]">{item.title}</span>
          </div>
          {item.detail && <p className="text-[11px] text-[var(--sg-text-secondary)] mt-0.5">{item.detail}</p>}
        </div>
      </div>
    ))}
  </div>
);

/* ==================== 6. DateRangePicker ==================== */
export interface DateRangePickerProps {
  selectedRange: [number, number];
  onChange: (range: [number, number]) => void;
}

/** Pill-styled geometric calendar range & time-window selector. */
export const DateRangePicker: React.FC<DateRangePickerProps> = ({ selectedRange, onChange }) => {
  const days = Array.from({ length: 14 }, (_, i) => i + 1);
  const [start, end] = selectedRange;

  const handleDay = (day: number) => {
    if (day < start || start !== end) {
      onChange([day, day]);
    } else {
      onChange([start, day]);
    }
  };

  return (
    <div className="rounded-[22px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-4 shadow-[var(--sg-shadow-bento)] space-y-3 w-[270px]">
      <div className="flex items-center justify-between text-xs font-bold">
        <span>2026 年 12 月</span>
        <span className="rounded-full bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)] px-2.5 py-0.5 text-[10px] sg-tabular">
          {start}日 – {end}日
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {days.map((d) => {
          const isEdge = d === start || d === end;
          const inRange = d > start && d < end;
          return (
            <button
              key={d}
              type="button"
              onClick={() => handleDay(d)}
              className={cn(
                'h-8 rounded-full text-xs sg-tabular font-bold transition-colors cursor-pointer',
                isEdge
                  ? 'bg-[var(--sg-accent-azure)] text-white'
                  : inRange
                    ? 'bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)]'
                    : 'text-[var(--sg-text-primary)] hover:bg-[var(--sg-bg-canvas)]',
              )}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ==================== 7. PopoverMenu ==================== */
export interface PopoverMenuProps {
  triggerLabel?: string;
  actions: { label: string; onClick: () => void; danger?: boolean }[];
}

/** Toggleable floating contextual menu with upward geometric pointer. */
export const PopoverMenu: React.FC<PopoverMenuProps> = ({ triggerLabel = '更多操作', actions }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <ButtonPill size="sm" variant="ghost" onClick={() => setOpen((v) => !v)}>
        {triggerLabel} ▾
      </ButtonPill>
      {open && (
        <div className="absolute right-0 mt-2 z-30 min-w-[168px] rounded-[18px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-1.5 shadow-[var(--sg-shadow-navy)]">
          {actions.map((act) => (
            <button
              key={act.label}
              type="button"
              onClick={() => {
                act.onClick();
                setOpen(false);
              }}
              className={cn(
                'w-full rounded-[12px] px-3 py-1.5 text-left text-xs font-medium hover:bg-[var(--sg-bg-canvas)] transition-colors cursor-pointer',
                act.danger ? 'text-[var(--sg-accent-coral)] font-bold' : 'text-[var(--sg-text-primary)]',
              )}
            >
              {act.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/* ==================== 8. TokenSwatchCard ==================== */
export interface TokenSwatchCardProps {
  name: string;
  cssVar: string;
  value: string;
  darkText?: boolean;
}

/** Interactive click-to-copy design token swatch tile. */
export const TokenSwatchCard: React.FC<TokenSwatchCardProps> = ({
  name,
  cssVar,
  value,
  darkText = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(`var(${cssVar})`);
    } catch {
      // Clipboard may be unavailable in non-secure/headless test envs
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        'rounded-[18px] p-3.5 h-20 flex flex-col justify-between text-left border transition-transform hover:-translate-y-0.5 cursor-pointer',
        darkText ? 'text-white border-white/10' : 'text-[var(--sg-text-primary)] border-[var(--sg-border-subtle)]',
      )}
      style={{ backgroundColor: value }}
    >
      <div className="flex items-center justify-between gap-2 w-full">
        <span className="text-[11px] font-bold">{name}</span>
        <span className="text-[10px] opacity-80">{copied ? '已複製!' : 'Copy'}</span>
      </div>
      <span className="text-[10px] font-mono opacity-85">{value}</span>
    </button>
  );
};
