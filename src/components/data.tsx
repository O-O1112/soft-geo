import React from 'react';
import { cn } from '../utils/cn';
import { GeoAvatar, GeoAvatarShape } from './geometry';

export type StatusTone = 'protected' | 'warning' | 'blocked' | 'neutral';

const STATUS_STYLE: Record<StatusTone, { bg: string; text: string; dot: string }> = {
  protected: { bg: 'var(--sg-status-white-bg)', text: 'var(--sg-status-white-text)', dot: '#2DD4BF' },
  warning: { bg: 'var(--sg-status-warn-bg)', text: 'var(--sg-status-warn-text)', dot: '#3B5BFF' },
  blocked: { bg: 'var(--sg-status-black-bg)', text: 'var(--sg-status-black-text)', dot: '#FB7185' },
  neutral: { bg: 'var(--sg-status-neutral-bg)', text: 'var(--sg-status-neutral-text)', dot: '#64748B' },
};

export interface StatusPillProps {
  tone?: StatusTone;
  label: string;
  className?: string;
}

/** Semantic dot-prefixed status capsule. */
export const StatusPill: React.FC<StatusPillProps> = ({ tone = 'protected', label, className }) => {
  const s = STATUS_STYLE[tone];
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold shrink-0', className)}
      style={{ backgroundColor: s.bg, color: s.text }}
    >
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.dot }} />
      {label}
    </span>
  );
};

export interface DonutGaugeProps {
  value: number;
  color?: 'mint' | 'azure' | 'coral' | 'amber';
  size?: number;
  label?: string;
}

const GAUGE_HEX = {
  mint: '#2DD4BF',
  azure: '#3B5BFF',
  coral: '#FB7185',
  amber: '#FBBF24',
};

/** Circular progress ring gauge with tabular percentage centered inside. */
export const DonutGauge: React.FC<DonutGaugeProps> = ({
  value,
  color = 'mint',
  size = 96,
  label,
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  const r = 38;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped / 100);

  return (
    <div className="inline-flex flex-col items-center gap-1 select-none">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 96 96" className="-rotate-90">
          <circle cx="48" cy="48" r={r} fill="none" stroke="var(--sg-border-subtle)" strokeWidth="11" />
          <circle
            cx="48"
            cy="48"
            r={r}
            fill="none"
            stroke={GAUGE_HEX[color]}
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <span className="absolute sg-tabular text-base font-bold text-[var(--sg-text-primary)]">{clamped}%</span>
      </div>
      {label && <span className="text-[11px] font-medium text-[var(--sg-text-secondary)]">{label}</span>}
    </div>
  );
};

export interface SemiArchGaugeProps {
  value: number;
  color?: 'coral' | 'mint' | 'azure';
  width?: number;
  label?: string;
}

/** Top semi-circular arch progress meter. */
export const SemiArchGauge: React.FC<SemiArchGaugeProps> = ({
  value,
  color = 'coral',
  width = 124,
  label,
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  const r = 46;
  const arcLen = Math.PI * r;
  const offset = arcLen * (1 - clamped / 100);

  return (
    <div className="inline-flex flex-col items-center select-none">
      <div className="relative flex flex-col items-center justify-end" style={{ width, height: Math.round(width * 0.58) }}>
        <svg width={width} height={Math.round(width * 0.58)} viewBox="0 0 124 72">
          <path
            d="M 16 62 A 46 46 0 0 1 108 62"
            fill="none"
            stroke="var(--sg-border-subtle)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 16 62 A 46 46 0 0 1 108 62"
            fill="none"
            stroke={GAUGE_HEX[color]}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <span className="absolute bottom-1 sg-tabular text-lg font-bold text-[var(--sg-text-primary)]">
          {clamped}%
        </span>
      </div>
      {label && <span className="mt-1 text-[11px] font-medium text-[var(--sg-text-secondary)]">{label}</span>}
    </div>
  );
};

export interface SparkBarsProps {
  values?: number[];
  height?: number;
}

/** Rounded vertical bar sparkline. */
export const SparkBars: React.FC<SparkBarsProps> = ({
  values = [38, 60, 46, 84, 68, 96, 54],
  height = 76,
}) => {
  const max = Math.max(...values, 1);
  const colors = ['var(--sg-border-subtle)', 'var(--sg-accent-azure)', 'var(--sg-border-subtle)', 'var(--sg-accent-mint)', 'var(--sg-accent-azure)', 'var(--sg-bg-navy)', 'var(--sg-accent-coral)'];

  return (
    <div className="inline-flex items-end gap-2" style={{ height }}>
      {values.map((v, i) => (
        <span
          key={i}
          className="w-3 rounded-full transition-all duration-300 sg-anim-spark"
          style={{
            height: `${Math.max(16, Math.round((v / max) * 100))}%`,
            backgroundColor: colors[i % colors.length],
            animationDelay: `${i * 55}ms`,
          }}
        />
      ))}
    </div>
  );
};

/** Centered vertical equalizer waveform bars with staggered live kinetic wave. */
export const WaveBars: React.FC<{ values?: number[]; height?: number }> = ({
  values = [26, 52, 82, 58, 98, 64, 78, 44, 26],
  height = 76,
}) => {
  const max = Math.max(...values, 1);
  const colors = ['var(--sg-accent-mint)', 'var(--sg-accent-mint)', 'var(--sg-accent-azure)', 'var(--sg-accent-azure)', 'var(--sg-accent-indigo)', 'var(--sg-accent-azure)', 'var(--sg-accent-coral)', 'var(--sg-accent-coral)', 'var(--sg-border-subtle)'];

  return (
    <div className="inline-flex items-center gap-1.5" style={{ height }}>
      {values.map((v, i) => (
        <span
          key={i}
          className="w-2.5 rounded-full transition-all duration-300 sg-anim-wave"
          style={{
            height: `${Math.max(18, Math.round((v / max) * 100))}%`,
            backgroundColor: colors[i % colors.length],
            animationDelay: `${i * 110}ms`,
          }}
        />
      ))}
    </div>
  );
};

export interface StatKPIProps {
  title: string;
  value: string;
  delta?: string;
  footnote?: string;
}

/** Crisp KPI metric Bento card with tabular-nums display & positive trend pill. */
export const StatKPI: React.FC<StatKPIProps> = ({
  title,
  value,
  delta = '+18%',
  footnote = '較昨日增加 24 分鐘',
}) => (
  <div className="rounded-[24px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-4.5 shadow-[var(--sg-shadow-bento)] flex flex-col justify-between gap-2 min-w-[200px]">
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs font-bold text-[var(--sg-text-secondary)]">{title}</span>
      {delta && (
        <span className="rounded-full px-2 py-0.5 text-[11px] font-bold bg-[var(--sg-status-white-bg)] text-[var(--sg-status-white-text)]">
          {delta}
        </span>
      )}
    </div>
    <div className="sg-tabular text-3xl font-black text-[var(--sg-text-primary)] leading-tight">{value}</div>
    {footnote && <div className="text-[11px] text-[var(--sg-text-secondary)]">{footnote}</div>}
  </div>
);

export interface WeekDayItem {
  day: string;
  date: string | number;
}

export interface WeekStripProps {
  days?: WeekDayItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

/** Interactive 7-day calendar strip highlighting the selected date pill. */
export const WeekStrip: React.FC<WeekStripProps> = ({
  days = [
    { day: '一', date: 2 },
    { day: '二', date: 3 },
    { day: '三', date: 4 },
    { day: '四', date: 5 },
    { day: '五', date: 6 },
    { day: '六', date: 7 },
    { day: '日', date: 8 },
  ],
  activeIndex,
  onSelect,
}) => (
  <div className="rounded-[20px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-2 grid grid-cols-7 gap-1.5">
    {days.map((d, idx) => {
      const active = idx === activeIndex;
      return (
        <button
          key={`${d.day}-${d.date}`}
          type="button"
          onClick={() => onSelect(idx)}
          className={cn(
            'rounded-[14px] py-2 flex flex-col items-center justify-center transition-colors cursor-pointer',
            active
              ? 'bg-[var(--sg-accent-azure)] text-white'
              : 'bg-[var(--sg-bg-canvas)] text-[var(--sg-text-primary)] hover:bg-slate-200/70',
          )}
        >
          <span className={cn('text-[10px]', active ? 'text-white/85' : 'text-[var(--sg-text-secondary)]')}>{d.day}</span>
          <span className="sg-tabular text-xs font-bold">{d.date}</span>
        </button>
      );
    })}
  </div>
);

export interface ListRowProps {
  title: string;
  subtitle: string;
  avatarShape?: GeoAvatarShape;
  statusTone?: StatusTone;
  statusLabel?: string;
  trailing?: React.ReactNode;
}

/** Composite entity list item combining Avatar, metadata, status pill & action slot. */
export const ListRow: React.FC<ListRowProps> = ({
  title,
  subtitle,
  avatarShape = 'squircle',
  statusTone = 'protected',
  statusLabel = '正常運作中',
  trailing,
}) => (
  <div className="rounded-[18px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-3">
    <div className="flex items-center gap-2.5 min-w-0">
      <GeoAvatar shape={avatarShape} size={36} status={statusTone === 'neutral' ? 'none' : statusTone} />
      <div className="min-w-0">
        <div className="text-xs font-bold text-[var(--sg-text-primary)] truncate">{title}</div>
        <div className="text-[11px] text-[var(--sg-text-secondary)] truncate">{subtitle}</div>
      </div>
    </div>
    <div className="flex items-center gap-2.5 shrink-0">
      <StatusPill tone={statusTone} label={statusLabel} />
      {trailing}
    </div>
  </div>
);

/** Soft-geometric placeholder loading row. */
export const SkeletonRow: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={cn(
      'rounded-[18px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] px-3.5 py-2.5 flex items-center gap-3 animate-pulse',
      className,
    )}
  >
    <span className="w-9 h-9 rounded-[12px] bg-[var(--sg-border-subtle)] shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="h-3 w-36 rounded-full bg-[var(--sg-border-subtle)]" />
      <div className="h-2.5 w-24 rounded-full bg-[var(--sg-bg-canvas)]" />
    </div>
  </div>
);

export interface OnboardingStepperProps {
  steps?: string[];
  currentStep: number; // 1-based
  onStepClick?: (step: number) => void;
}

/** Three-stage onboarding progress pill bar. */
export const OnboardingStepper: React.FC<OnboardingStepperProps> = ({
  steps = ['1. 基礎設定', '2. 過濾規則', '3. 連線綁定'],
  currentStep,
  onStepClick,
}) => (
  <div className="grid grid-cols-3 gap-2 w-full">
    {steps.map((label, idx) => {
      const stepNum = idx + 1;
      const done = stepNum < currentStep;
      const active = stepNum === currentStep;
      return (
        <button
          key={label}
          type="button"
          onClick={() => onStepClick?.(stepNum)}
          className={cn(
            'rounded-full px-3 py-2 text-xs font-bold text-center transition-colors',
            onStepClick && 'cursor-pointer',
            active
              ? 'bg-[var(--sg-bg-navy)] text-white'
              : done
                ? 'bg-[var(--sg-status-white-bg)] text-[var(--sg-status-white-text)]'
                : 'bg-[var(--sg-bg-surface-subtle)] text-[var(--sg-text-secondary)]',
          )}
        >
          {label}
        </button>
      );
    })}
  </div>
);

export interface AppUsageBarProps {
  appName: string;
  duration: string;
  percent: number;
  category?: 'white' | 'gray' | 'black';
}

const CAT_COLOR = {
  white: '#2DD4BF',
  gray: '#6E82FF',
  black: '#FB7185',
};

/** App usage metric row with color-coded progress capsule and tabular time. */
export const AppUsageBar: React.FC<AppUsageBarProps> = ({
  appName,
  duration,
  percent,
  category = 'white',
}) => (
  <div className="rounded-[16px] bg-[var(--sg-bg-surface-subtle)] px-4 py-2.5 flex items-center gap-3">
    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: CAT_COLOR[category] }} />
    <span className="text-xs font-bold text-[var(--sg-text-primary)] w-32 truncate">{appName}</span>
    <div className="flex-1 h-2.5 rounded-full bg-[var(--sg-border-subtle)] overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{ width: `${Math.max(4, Math.min(100, percent))}%`, backgroundColor: CAT_COLOR[category] }}
      />
    </div>
    <span className="sg-tabular text-xs font-bold text-[var(--sg-text-primary)] w-14 text-right">{duration}</span>
  </div>
);
