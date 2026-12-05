import React, { useRef } from 'react';
import { cn } from '../utils/cn';

export type ButtonVariant = 'primary' | 'navy' | 'mint' | 'coral' | 'ghost';
export type ButtonSize = 'md' | 'sm';

export interface ButtonPillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const BTN_VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-[var(--sg-accent-azure)] text-white hover:brightness-105',
  navy: 'bg-[var(--sg-bg-navy)] text-white hover:bg-[var(--sg-bg-navy-elevated)]',
  mint: 'bg-[var(--sg-accent-mint)] text-[#151D2E] hover:brightness-95',
  coral: 'bg-[var(--sg-accent-coral)] text-white hover:brightness-105',
  ghost: 'bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] border border-[var(--sg-border-subtle)] hover:bg-[var(--sg-bg-canvas)]',
};

const BTN_SIZE: Record<ButtonSize, string> = {
  md: 'h-10 px-5 text-xs',
  sm: 'h-[30px] px-3.5 text-[11px]',
};

/** Full-pill Soft-Geo action button across 5 semantic tones and 2 sizes. */
export const ButtonPill: React.FC<ButtonPillProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...rest
}) => (
  <button
    type={type}
    className={cn(
      'inline-flex items-center justify-center gap-1.5 rounded-full font-bold sg-anim-press focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--sg-accent-azure)]/25 disabled:opacity-45 cursor-pointer shrink-0',
      BTN_VARIANT[variant],
      BTN_SIZE[size],
      className,
    )}
    {...rest}
  >
    {children}
  </button>
);

export interface SwitchControlProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

/** Accessible pill toggle switch. */
export const SwitchControl: React.FC<SwitchControlProps> = ({
  checked,
  onChange,
  label,
  disabled = false,
}) => (
  <label className={cn('inline-flex items-center gap-2 select-none', disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer')}>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative w-12 h-7 rounded-full transition-colors p-1 shrink-0 cursor-pointer',
        checked ? 'bg-[var(--sg-accent-azure)]' : 'bg-[var(--sg-border-subtle)]',
      )}
    >
      <span
        className={cn(
          'block w-5 h-5 rounded-full bg-white shadow-xs transition-transform duration-300 ease-[var(--sg-motion-ease)]',
          checked ? 'translate-x-5' : 'translate-x-0',
        )}
      />
    </button>
    {label && <span className="text-xs font-medium text-[var(--sg-text-primary)]">{label}</span>}
  </label>
);

export interface CheckboxControlProps {
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

/** Squircle checkbox supporting checked and indeterminate dash states. */
export const CheckboxControl: React.FC<CheckboxControlProps> = ({
  checked,
  indeterminate = false,
  onChange,
  label,
}) => (
  <label className="inline-flex items-center gap-2 cursor-pointer select-none">
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'w-7 h-7 rounded-[10px] flex items-center justify-center transition-colors border-2 cursor-pointer',
        indeterminate
          ? 'bg-[var(--sg-bg-navy)] border-[var(--sg-bg-navy)] text-white'
          : checked
            ? 'bg-[var(--sg-accent-mint)] border-[var(--sg-accent-mint)] text-white'
            : 'bg-[var(--sg-bg-surface)] border-[var(--sg-border-subtle)]',
      )}
    >
      {indeterminate ? (
        <span className="w-3 h-0.5 rounded-full bg-white" />
      ) : checked ? (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path d="M3 8.5L6.5 12L13 4.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="sg-anim-check" />
        </svg>
      ) : null}
    </button>
    {label && <span className="text-xs font-medium text-[var(--sg-text-primary)]">{label}</span>}
  </label>
);

export interface RadioControlProps {
  selected: boolean;
  onSelect: () => void;
  label?: string;
}

/** Concentric circle radio button. */
export const RadioControl: React.FC<RadioControlProps> = ({ selected, onSelect, label }) => (
  <label className="inline-flex items-center gap-2 cursor-pointer select-none">
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={label}
      onClick={onSelect}
      className={cn(
        'w-7 h-7 rounded-full flex items-center justify-center bg-[var(--sg-bg-surface)] border-2 transition-colors cursor-pointer',
        selected ? 'border-[var(--sg-accent-azure)]' : 'border-[var(--sg-border-subtle)]',
      )}
    >
      {selected && <span className="w-3.5 h-3.5 rounded-full bg-[var(--sg-accent-azure)]" />}
    </button>
    {label && <span className="text-xs font-medium text-[var(--sg-text-primary)]">{label}</span>}
  </label>
);

export interface SegmentedToggleProps {
  options: [string, string];
  value: 0 | 1;
  onChange: (idx: 0 | 1) => void;
}

/** Two-option pill switcher with deep navy active capsule. */
export const SegmentedToggle: React.FC<SegmentedToggleProps> = ({ options, value, onChange }) => (
  <div className="inline-flex items-center rounded-full bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-1 gap-1">
    {options.map((opt, idx) => {
      const active = value === idx;
      return (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(idx as 0 | 1)}
          className={cn(
            'rounded-full px-3.5 py-1 text-xs font-bold transition-colors cursor-pointer',
            active ? 'bg-[var(--sg-bg-navy)] text-white' : 'text-[var(--sg-text-secondary)] hover:text-[var(--sg-text-primary)]',
          )}
        >
          {opt}
        </button>
      );
    })}
  </div>
);

export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  state?: 'default' | 'focus' | 'error' | 'disabled';
  errorText?: string;
}

/** Rounded form text input supporting default, focus ring, error coral border & disabled modes. */
export const InputField: React.FC<InputFieldProps> = ({
  state = 'default',
  errorText,
  disabled,
  className,
  ...rest
}) => {
  const isDisabled = disabled || state === 'disabled';
  const isError = state === 'error' || Boolean(errorText);

  return (
    <div className={cn('relative w-full', className)}>
      <input
        disabled={isDisabled}
        className={cn(
          'w-full h-[42px] rounded-[14px] px-3.5 text-xs transition-all focus:outline-none',
          isDisabled
            ? 'bg-[var(--sg-bg-canvas)] border border-[var(--sg-border-subtle)] text-[var(--sg-text-secondary)] cursor-not-allowed'
            : isError
              ? 'bg-[var(--sg-bg-surface)] border-2 border-[var(--sg-accent-coral)] text-[var(--sg-text-primary)]'
              : state === 'focus'
                ? 'bg-[var(--sg-bg-surface)] border-2 border-[var(--sg-accent-azure)] text-[var(--sg-text-primary)] shadow-[var(--sg-shadow-focus)]'
                : 'bg-[var(--sg-bg-surface-subtle)] border border-[var(--sg-border-subtle)] text-[var(--sg-text-primary)] focus:bg-[var(--sg-bg-surface)] focus:border-2 focus:border-[var(--sg-accent-azure)] focus:shadow-[var(--sg-shadow-focus)]',
        )}
        {...rest}
      />
      {errorText && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-[var(--sg-accent-coral)]">
          {errorText}
        </span>
      )}
    </div>
  );
};

export interface PinCodeInputProps {
  length?: number;
  value: string;
  onChange: (val: string) => void;
}

/** Multi-cell squircle PIN verification input with automatic focus advance. */
export const PinCodeInput: React.FC<PinCodeInputProps> = ({ length = 4, value, onChange }) => {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? '');

  const handleDigit = (idx: number, char: string) => {
    const clean = char.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = clean;
    onChange(next.join(''));
    if (clean && idx < length - 1) refs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  return (
    <div className="inline-flex items-center gap-2.5">
      {digits.map((d, idx) => (
        <input
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          aria-label={`PIN digit ${idx + 1}`}
          value={d}
          onChange={(e) => handleDigit(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          className={cn(
            'w-11 h-12 rounded-[14px] text-center text-base font-bold sg-tabular bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] border-2 transition-all focus:outline-none',
            d ? 'border-[var(--sg-border-subtle)]' : 'border-[var(--sg-border-subtle)]',
            'focus:border-[var(--sg-accent-azure)] focus:shadow-[var(--sg-shadow-focus)]',
          )}
        />
      ))}
    </div>
  );
};

export interface SelectOption {
  id: string;
  label: string;
}

export interface SelectDropdownProps {
  options: SelectOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  className?: string;
}

/** Elevated rounded dropdown menu list with azure-tint selected row & check icon. */
export const SelectDropdown: React.FC<SelectDropdownProps> = ({
  options,
  selectedId,
  onSelect,
  className,
}) => (
  <div
    role="listbox"
    className={cn(
      'rounded-[20px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-2 shadow-[var(--sg-shadow-bento)] space-y-1 min-w-[210px]',
      className,
    )}
  >
    {options.map((opt) => {
      const sel = opt.id === selectedId;
      return (
        <button
          key={opt.id}
          role="option"
          aria-selected={sel}
          type="button"
          onClick={() => onSelect(opt.id)}
          className={cn(
            'w-full rounded-[12px] px-3 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer',
            sel
              ? 'bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)] font-bold'
              : 'text-[var(--sg-text-primary)] font-medium hover:bg-[var(--sg-bg-canvas)]',
          )}
        >
          <span>{opt.label}</span>
          {sel && <span>✓</span>}
        </button>
      );
    })}
  </div>
);

export interface SliderRuleCardProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  unit?: string;
  accent?: 'mint' | 'azure' | 'coral';
  onChange: (value: number) => void;
}

const SLIDER_COLOR = {
  mint: '#2DD4BF',
  azure: '#3B5BFF',
  coral: '#FB7185',
};

/** Deep navy rule slider card with live tabular-nums readout. */
export const SliderRuleCard: React.FC<SliderRuleCardProps> = ({
  label,
  value,
  min = 0,
  max = 120,
  unit = 'm',
  accent = 'mint',
  onChange,
}) => {
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  const color = SLIDER_COLOR[accent];

  return (
    <div className="rounded-[20px] bg-[var(--sg-bg-navy)] text-white px-4 py-3.5 space-y-3 shadow-[var(--sg-shadow-navy)]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-200">{label}</span>
        <span className="sg-tabular text-xs font-bold" style={{ color }}>
          {value}
          {unit}
        </span>
      </div>
      <div className="relative flex items-center h-5">
        <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
          <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          aria-label={label}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute w-4 h-4 rounded-full shadow-md border-2 border-white -translate-x-1/2"
          style={{ left: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};

export interface GeoTooltipProps {
  text: string;
  tone?: 'navy' | 'light';
  className?: string;
}

/** Geometric speech tooltip with centered bottom pointer arrow. */
export const GeoTooltip: React.FC<GeoTooltipProps> = ({ text, tone = 'navy', className }) => (
  <div className={cn('relative inline-flex flex-col items-center', className)}>
    <div
      className={cn(
        'rounded-[14px] px-3.5 py-1.5 text-xs font-medium shadow-sm',
        tone === 'navy'
          ? 'bg-[var(--sg-bg-navy)] text-white'
          : 'bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] border border-[var(--sg-border-subtle)]',
      )}
    >
      {text}
    </div>
    <span
      className={cn(
        'w-2.5 h-2.5 rotate-45 -mt-1.5',
        tone === 'navy'
          ? 'bg-[var(--sg-bg-navy)]'
          : 'bg-[var(--sg-bg-surface)] border-r border-b border-[var(--sg-border-subtle)]',
      )}
    />
  </div>
);

export interface ToastBannerProps {
  variant?: 'success' | 'alert' | 'navy';
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Floating bento toast notification with polygonal status icon & pill action. */
export const ToastBanner: React.FC<ToastBannerProps> = ({
  variant = 'success',
  message,
  actionLabel = 'OK',
  onAction,
}) => {
  const dark = variant === 'navy';
  const badgeColor = variant === 'success' ? '#2DD4BF' : variant === 'alert' ? '#FB7185' : '#FBBF24';

  return (
    <div
      className={cn(
        'rounded-[18px] px-3.5 py-2.5 flex items-center justify-between gap-3 border shadow-[var(--sg-shadow-bento)] sg-anim-pop',
        dark
          ? 'bg-[var(--sg-bg-navy)] border-white/10 text-white'
          : 'bg-[var(--sg-bg-surface)] border-[var(--sg-border-subtle)] text-[var(--sg-text-primary)]',
      )}
    >
      <div className="flex items-center gap-2.5">
        <span className="w-5 h-5 rounded-md rotate-45 shrink-0" style={{ backgroundColor: badgeColor }} />
        <span className="text-xs font-bold">{message}</span>
      </div>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className={cn(
            'rounded-full px-2.5 py-1 text-[11px] font-bold transition-opacity hover:opacity-90 cursor-pointer',
            dark ? 'bg-[var(--sg-bg-navy-elevated)] text-white' : 'bg-[var(--sg-bg-canvas)] text-[var(--sg-text-secondary)]',
          )}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export interface LinearProgressProps {
  label: string;
  value: number;
  color?: 'mint' | 'azure' | 'coral';
  dark?: boolean;
}

/** Capsule progress bar with percentage readout. */
export const LinearProgress: React.FC<LinearProgressProps> = ({ label, value, color = 'mint', dark = false }) => {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="space-y-1.5 w-full">
      <div className="flex items-center justify-between text-xs font-bold">
        <span className={dark ? 'text-white' : 'text-[var(--sg-text-primary)]'}>{label}</span>
        <span className="sg-tabular" style={{ color: dark ? '#6E82FF' : 'var(--sg-accent-azure)' }}>{clamped}%</span>
      </div>
      <div className={cn('h-3 rounded-full overflow-hidden', dark ? 'bg-white/15' : 'bg-[var(--sg-border-subtle)]')}>
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${clamped}%`, backgroundColor: SLIDER_COLOR[color] }}
        />
      </div>
    </div>
  );
};

export interface AlertBannerProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Pastel azure sparkle recommendation strip with pill CTA. */
export const AlertBanner: React.FC<AlertBannerProps> = ({ message, actionLabel = '套用', onAction }) => (
  <div className="rounded-[18px] bg-[var(--sg-tint-azure)] border border-[var(--sg-accent-azure)]/25 px-4 py-2.5 flex items-center justify-between gap-3">
    <div className="flex items-center gap-2.5">
      <span className="w-4 h-4 rounded-xs rotate-45 bg-[var(--sg-accent-azure)] shrink-0" />
      <span className="text-xs font-bold text-[var(--sg-text-primary)]">{message}</span>
    </div>
    {actionLabel && (
      <ButtonPill size="sm" variant="primary" onClick={onAction}>
        {actionLabel}
      </ButtonPill>
    )}
  </div>
);

export interface EmptyStateProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Centered Soft-Geo empty state card with Squircle + Hexagon illustration. */
export const EmptyState: React.FC<EmptyStateProps> = ({ title, actionLabel = '重新掃描', onAction }) => (
  <div className="rounded-[24px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-6 flex flex-col items-center justify-center text-center gap-3">
    <div className="w-12 h-12 rounded-[16px] bg-[var(--sg-bg-canvas)] flex items-center justify-center">
      <span className="w-6 h-6 rounded-md rotate-45 bg-[var(--sg-accent-indigo)]" />
    </div>
    <div className="text-xs font-bold text-[var(--sg-text-primary)]">{title}</div>
    {actionLabel && (
      <ButtonPill size="sm" variant="ghost" onClick={onAction}>
        {actionLabel}
      </ButtonPill>
    )}
  </div>
);
