import React, { useState } from 'react';
import { cn } from '../utils/cn';

export type GeoShapeKind = 'circle' | 'squircle' | 'hex' | 'diamond' | 'star' | 'leaf';
export type GeoAccentTone = 'azure' | 'navy' | 'mint' | 'coral' | 'amber' | 'indigo';

const TONE_HEX: Record<GeoAccentTone, string> = {
  azure: '#3B5BFF',
  navy: '#151D2E',
  mint: '#2DD4BF',
  coral: '#FB7185',
  amber: '#FBBF24',
  indigo: '#6E82FF',
};

const DEFAULT_SHAPE_TONE: Record<GeoShapeKind, GeoAccentTone> = {
  circle: 'azure',
  squircle: 'navy',
  hex: 'mint',
  diamond: 'coral',
  star: 'amber',
  leaf: 'indigo',
};

export interface GeoShapeProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: GeoShapeKind;
  tone?: GeoAccentTone;
  size?: number;
}

/** Pure soft-geometric silhouette primitive with subtle inner emblem. */
export const GeoShape: React.FC<GeoShapeProps> = ({
  shape = 'circle',
  tone,
  size = 76,
  className,
  children,
  ...rest
}) => {
  const fill = TONE_HEX[tone ?? DEFAULT_SHAPE_TONE[shape]];

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center select-none shrink-0 sg-anim-press',
        shape === 'star' && 'sg-anim-star',
        className,
      )}
      style={{ width: size, height: size }}
      {...rest}
    >
      <svg width={size} height={size} viewBox="0 0 84 84" fill="none" aria-hidden="true">
        {shape === 'circle' && (
          <>
            <circle cx="42" cy="42" r="38" fill={fill} />
            <circle cx="42" cy="42" r="14" fill="#FFFFFF" fillOpacity="0.25" />
          </>
        )}
        {shape === 'squircle' && (
          <>
            <rect x="4" y="4" width="76" height="76" rx="24" fill={fill} />
            <rect x="27" y="27" width="30" height="30" rx="10" fill="#FFFFFF" fillOpacity="0.22" />
          </>
        )}
        {shape === 'hex' && (
          <>
            <path
              d="M36 5.5C39.7 3.4 44.3 3.4 48 5.5L73.5 20.2C77.2 22.3 79.5 26.3 79.5 30.6V53.4C79.5 57.7 77.2 61.7 73.5 63.8L48 78.5C44.3 80.6 39.7 80.6 36 78.5L10.5 63.8C6.8 61.7 4.5 57.7 4.5 53.4V30.6C4.5 26.3 6.8 22.3 10.5 20.2L36 5.5Z"
              fill={fill}
            />
            <polygon points="42,27 55,34.5 55,49.5 42,57 29,49.5 29,34.5" fill="#FFFFFF" fillOpacity="0.26" />
          </>
        )}
        {shape === 'diamond' && (
          <>
            <rect
              x="16"
              y="16"
              width="52"
              height="52"
              rx="14"
              transform="rotate(45 42 42)"
              fill={fill}
            />
            <circle cx="42" cy="42" r="11" fill="#FFFFFF" fillOpacity="0.3" />
          </>
        )}
        {shape === 'star' && (
          <>
            <path
              d="M42 4C46 22 62 38 80 42C62 46 46 62 42 80C38 62 22 46 4 42C22 38 38 22 42 4Z"
              fill={fill}
              stroke={fill}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <circle cx="42" cy="42" r="10" fill="#FFFFFF" fillOpacity="0.34" />
          </>
        )}
        {shape === 'leaf' && (
          <>
            <path
              d="M42 4H68C74.6 4 80 9.4 80 16V42C80 63 63 80 42 80H16C9.4 80 4 74.6 4 68V42C4 21 21 4 42 4Z"
              fill={fill}
            />
            <circle cx="42" cy="42" r="12" fill="#FFFFFF" fillOpacity="0.28" />
          </>
        )}
      </svg>
      {children}
    </div>
  );
};

export type GeoContainerVariant = 'ticket' | 'chamfer' | 'arch' | 'notched';

export interface GeoContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: GeoContainerVariant;
  badge?: string;
}

/** Asymmetric or notched soft-geometric card container (Ticket, Chamfer, Arch, Notched). */
export const GeoContainer: React.FC<GeoContainerProps> = ({
  variant = 'ticket',
  badge,
  className,
  children,
  ...rest
}) => {
  if (variant === 'ticket') {
    return (
      <div
        className={cn(
          'relative rounded-[24px] bg-[var(--sg-bg-navy)] text-white p-5 shadow-[var(--sg-shadow-navy)] overflow-hidden sg-anim-card',
          className,
        )}
        {...rest}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent sg-anim-shimmer"
        />
        <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[var(--sg-bg-canvas)]" />
        <span className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[var(--sg-bg-canvas)]" />
        <div className="border-b border-dashed border-white/20 pb-3 mb-3 flex items-center justify-between">
          <span className="w-7 h-7 rounded-[10px] bg-[var(--sg-accent-mint)] inline-block" />
          {badge && <span className="text-xs font-bold tracking-wide text-slate-300">{badge}</span>}
        </div>
        {children}
      </div>
    );
  }

  if (variant === 'arch') {
    return (
      <div
        className={cn(
          'sg-arch bg-[var(--sg-accent-azure)] text-white p-6 pt-8 shadow-[var(--sg-shadow-navy)] flex flex-col items-center text-center sg-anim-card',
          className,
        )}
        {...rest}
      >
        <div className="w-9 h-9 rounded-full bg-white/25 mb-3 flex items-center justify-center sg-anim-float">
          <span className="w-3.5 h-3.5 rounded-full bg-white" />
        </div>
        {children}
      </div>
    );
  }

  if (variant === 'chamfer') {
    return (
      <div
        className={cn(
          'relative bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] p-5 border border-[var(--sg-border-subtle)] shadow-[var(--sg-shadow-bento)] sg-anim-card',
          className,
        )}
        style={{
          borderRadius: '24px 8px 24px 24px',
          clipPath: 'polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 0 100%)',
        }}
        {...rest}
      >
        <div className="w-16 h-2.5 rounded-full bg-[var(--sg-accent-azure)] mb-3" />
        {children}
      </div>
    );
  }

  // notched
  return (
    <div
      className={cn(
        'relative rounded-[24px] bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] p-5 border border-[var(--sg-border-subtle)] shadow-[var(--sg-shadow-bento)] sg-anim-card',
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="absolute top-1.5 right-1.5 w-8 h-8 rounded-full bg-[var(--sg-accent-coral)]/45 sg-anim-pulse-ring"
      />
      <span
        aria-hidden="true"
        className="absolute top-1.5 right-1.5 w-8 h-8 rounded-full bg-[var(--sg-accent-coral)] flex items-center justify-center text-white text-sm font-bold shadow-sm"
      >
        +
      </span>
      <div className="w-9 h-9 rounded-[12px] bg-[var(--sg-bg-canvas)] mb-3" />
      {children}
    </div>
  );
};

export type MascotMood = 'normal' | 'happy' | 'alert' | 'angry';

const MASCOT_BG: Record<MascotMood, string> = {
  normal: '#6E82FF',
  happy: '#2DD4BF',
  alert: '#FBBF24',
  angry: '#FB7185',
};

export interface MascotCloudProps extends React.HTMLAttributes<HTMLDivElement> {
  mood?: MascotMood;
  size?: number;
}

/** Soft-Geo signature geometric Cloud mascot with breathing float, natural blink & elastic squish. */
export const MascotCloud: React.FC<MascotCloudProps> = ({
  mood = 'normal',
  size = 84,
  className,
  onClick,
  ...rest
}) => {
  const [squishing, setSquishing] = useState(false);
  const height = Math.round(size * 0.875);
  const fill = MASCOT_BG[mood];

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    setSquishing(true);
    setTimeout(() => setSquishing(false), 480);
    onClick?.(e);
  };

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center shrink-0 select-none sg-anim-float cursor-pointer',
        squishing && 'sg-anim-squish',
        className,
      )}
      role="img"
      aria-label={`SoftGeo mascot ${mood}`}
      onClick={handleClick}
      {...rest}
    >
      <svg width={size} height={height} viewBox="0 0 96 84" fill="none">
        <path
          d="M24 72C11.8497 72 2 62.1503 2 50C2 39.2 9.8 30.2 20.1 28.4C23.5 14.5 36.1 4 51 4C68.6731 4 83 18.3269 83 36C83 36.5 83 37 82.9 37.5C89.9 40.3 94 47.1 94 55C94 64.3888 86.3888 72 77 72H24Z"
          fill={fill}
          className="transition-colors duration-200"
        />
        {mood === 'happy' ? (
          <>
            <path d="M34 45C35.5 41.5 40.5 41.5 42 45" stroke="#151D2E" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M54 45C55.5 41.5 60.5 41.5 62 45" stroke="#151D2E" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : mood === 'angry' ? (
          <>
            <path d="M33 38L42 42" stroke="#151D2E" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M63 38L54 42" stroke="#151D2E" strokeWidth="3.2" strokeLinecap="round" />
            <rect x="35" y="44" width="5" height="9" rx="2.5" fill="#151D2E" />
            <rect x="56" y="44" width="5" height="9" rx="2.5" fill="#151D2E" />
          </>
        ) : (
          <g className="sg-anim-blink">
            <rect x="35" y="40" width="6" height="12" rx="3" fill="#151D2E" />
            <rect x="55" y="40" width="6" height="12" rx="3" fill="#151D2E" />
          </g>
        )}
      </svg>
    </div>
  );
};

export type GeoAvatarShape = 'circle' | 'squircle' | 'hex' | 'leaf';
export type GeoAvatarStatus = 'protected' | 'warning' | 'blocked' | 'azure' | 'none';

const AVATAR_BG: Record<GeoAvatarShape, string> = {
  circle: '#3B5BFF',
  squircle: '#151D2E',
  hex: '#6E82FF',
  leaf: '#2DD4BF',
};

const STATUS_DOT: Record<Exclude<GeoAvatarStatus, 'none'>, string> = {
  protected: '#2DD4BF',
  warning: '#FBBF24',
  blocked: '#FB7185',
  azure: '#3B5BFF',
};

export interface GeoAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: GeoAvatarShape;
  status?: GeoAvatarStatus;
  size?: number;
  initials?: string;
}

/** Geometric Avatar frame supporting Circle, Squircle, SoftHex, and Leaf contours. */
export const GeoAvatar: React.FC<GeoAvatarProps> = ({
  shape = 'circle',
  status = 'protected',
  size = 56,
  initials,
  className,
  ...rest
}) => {
  const fill = AVATAR_BG[shape];

  return (
    <div
      className={cn('relative inline-flex items-center justify-center shrink-0 select-none', className)}
      style={{ width: size, height: size }}
      {...rest}
    >
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        {shape === 'circle' && <circle cx="32" cy="32" r="30" fill={fill} />}
        {shape === 'squircle' && <rect x="2" y="2" width="60" height="60" rx="20" fill={fill} />}
        {shape === 'hex' && (
          <path
            d="M27.5 4.2C30.3 2.6 33.7 2.6 36.5 4.2L55.3 15C58.1 16.6 59.8 19.6 59.8 22.8V41.2C59.8 44.4 58.1 47.4 55.3 49L36.5 59.8C33.7 61.4 30.3 61.4 27.5 59.8L8.7 49C5.9 47.4 4.2 44.4 4.2 41.2V22.8C4.2 19.6 5.9 16.6 8.7 15L27.5 4.2Z"
            fill={fill}
          />
        )}
        {shape === 'leaf' && (
          <path d="M32 2H54C58.4 2 62 5.6 62 10V32C62 48.6 48.6 62 32 62H10C5.6 62 2 58.4 2 54V32C2 15.4 15.4 2 32 2Z" fill={fill} />
        )}
        {!initials && (
          <>
            <circle cx="32" cy="24" r="9" fill="#FFFFFF" fillOpacity="0.92" />
            <path d="M17 48C17 41.5 23.7 36 32 36C40.3 36 47 41.5 47 48V49C47 50.1 46.1 51 45 51H19C17.9 51 17 50.1 17 49V48Z" fill="#FFFFFF" fillOpacity="0.86" />
          </>
        )}
      </svg>
      {initials && (
        <span className="absolute inset-0 flex items-center justify-center font-bold text-white text-sm">
          {initials}
        </span>
      )}
      {status !== 'none' && (
        <span
          className="absolute -bottom-0.5 -right-0.5 rounded-full border-2 border-white"
          style={{
            width: Math.max(12, Math.round(size * 0.26)),
            height: Math.max(12, Math.round(size * 0.26)),
            backgroundColor: STATUS_DOT[status],
          }}
        />
      )}
    </div>
  );
};

export type GeoIconPreset = 'plus' | 'lock' | 'bolt' | 'spark' | 'search' | 'close';

export interface GeoIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shape?: GeoAvatarShape;
  tone?: GeoAccentTone;
  preset?: GeoIconPreset;
  size?: number;
}

const ICON_PATHS: Record<GeoIconPreset, React.ReactNode> = {
  plus: <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />,
  lock: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <path d="M8 10V7C8 4.8 9.8 3 12 3C14.2 3 16 4.8 16 7V10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  bolt: <path d="M13 2L4 14H12L11 22L20 10H12L13 2Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />,
  spark: <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M16 16L20 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  close: <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />,
};

/** Multi-contour geometric icon action button. */
export const GeoIconButton: React.FC<GeoIconButtonProps> = ({
  shape = 'circle',
  tone = 'azure',
  preset = 'plus',
  size = 48,
  className,
  children,
  type = 'button',
  ...rest
}) => {
  const bg = TONE_HEX[tone];
  const fg = tone === 'mint' || tone === 'amber' ? '#151D2E' : '#FFFFFF';
  const radiusStyle: React.CSSProperties =
    shape === 'circle'
      ? { borderRadius: 999 }
      : shape === 'squircle'
        ? { borderRadius: Math.round(size * 0.34) }
        : shape === 'leaf'
          ? { borderRadius: `${Math.round(size * 0.48)}px ${Math.round(size * 0.16)}px` }
          : { clipPath: 'polygon(50% 2%, 94% 25%, 94% 75%, 50% 98%, 6% 75%, 6% 25%)', borderRadius: 12 };

  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center shrink-0 transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--sg-accent-azure)]/30 cursor-pointer',
        className,
      )}
      style={{ width: size, height: size, backgroundColor: bg, color: fg, ...radiusStyle }}
      {...rest}
    >
      {children ?? (
        <svg width={Math.round(size * 0.46)} height={Math.round(size * 0.46)} viewBox="0 0 24 24" fill="none">
          {ICON_PATHS[preset]}
        </svg>
      )}
    </button>
  );
};
