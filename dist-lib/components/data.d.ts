import React from 'react';
import { GeoAvatarShape } from './geometry';
export type StatusTone = 'protected' | 'warning' | 'blocked' | 'neutral';
export interface StatusPillProps {
    tone?: StatusTone;
    label: string;
    className?: string;
}
/** Semantic dot-prefixed status capsule. */
export declare const StatusPill: React.FC<StatusPillProps>;
export interface DonutGaugeProps {
    value: number;
    color?: 'mint' | 'azure' | 'coral' | 'amber';
    size?: number;
    label?: string;
}
/** Circular progress ring gauge with tabular percentage centered inside. */
export declare const DonutGauge: React.FC<DonutGaugeProps>;
export interface SemiArchGaugeProps {
    value: number;
    color?: 'coral' | 'mint' | 'azure';
    width?: number;
    label?: string;
}
/** Top semi-circular arch progress meter. */
export declare const SemiArchGauge: React.FC<SemiArchGaugeProps>;
export interface SparkBarsProps {
    values?: number[];
    height?: number;
}
/** Rounded vertical bar sparkline. */
export declare const SparkBars: React.FC<SparkBarsProps>;
/** Centered vertical equalizer waveform bars with staggered live kinetic wave. */
export declare const WaveBars: React.FC<{
    values?: number[];
    height?: number;
}>;
export interface StatKPIProps {
    title: string;
    value: string;
    delta?: string;
    footnote?: string;
}
/** Crisp KPI metric Bento card with tabular-nums display & positive trend pill. */
export declare const StatKPI: React.FC<StatKPIProps>;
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
export declare const WeekStrip: React.FC<WeekStripProps>;
export interface ListRowProps {
    title: string;
    subtitle: string;
    avatarShape?: GeoAvatarShape;
    statusTone?: StatusTone;
    statusLabel?: string;
    trailing?: React.ReactNode;
}
/** Composite entity list item combining Avatar, metadata, status pill & action slot. */
export declare const ListRow: React.FC<ListRowProps>;
/** Soft-geometric placeholder loading row. */
export declare const SkeletonRow: React.FC<{
    className?: string;
}>;
export interface OnboardingStepperProps {
    steps?: string[];
    currentStep: number;
    onStepClick?: (step: number) => void;
}
/** Three-stage onboarding progress pill bar. */
export declare const OnboardingStepper: React.FC<OnboardingStepperProps>;
export interface AppUsageBarProps {
    appName: string;
    duration: string;
    percent: number;
    category?: 'white' | 'gray' | 'black';
}
/** App usage metric row with color-coded progress capsule and tabular time. */
export declare const AppUsageBar: React.FC<AppUsageBarProps>;
