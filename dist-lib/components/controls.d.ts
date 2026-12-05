import React from 'react';
export type ButtonVariant = 'primary' | 'navy' | 'mint' | 'coral' | 'ghost';
export type ButtonSize = 'md' | 'sm';
export interface ButtonPillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
}
/** Full-pill Soft-Geo action button across 5 semantic tones and 2 sizes. */
export declare const ButtonPill: React.FC<ButtonPillProps>;
export interface SwitchControlProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
}
/** Accessible pill toggle switch. */
export declare const SwitchControl: React.FC<SwitchControlProps>;
export interface CheckboxControlProps {
    checked: boolean;
    indeterminate?: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
}
/** Squircle checkbox supporting checked and indeterminate dash states. */
export declare const CheckboxControl: React.FC<CheckboxControlProps>;
export interface RadioControlProps {
    selected: boolean;
    onSelect: () => void;
    label?: string;
}
/** Concentric circle radio button. */
export declare const RadioControl: React.FC<RadioControlProps>;
export interface SegmentedToggleProps {
    options: [string, string];
    value: 0 | 1;
    onChange: (idx: 0 | 1) => void;
}
/** Two-option pill switcher with deep navy active capsule. */
export declare const SegmentedToggle: React.FC<SegmentedToggleProps>;
export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    state?: 'default' | 'focus' | 'error' | 'disabled';
    errorText?: string;
}
/** Rounded form text input supporting default, focus ring, error coral border & disabled modes. */
export declare const InputField: React.FC<InputFieldProps>;
export interface PinCodeInputProps {
    length?: number;
    value: string;
    onChange: (val: string) => void;
}
/** Multi-cell squircle PIN verification input with automatic focus advance. */
export declare const PinCodeInput: React.FC<PinCodeInputProps>;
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
export declare const SelectDropdown: React.FC<SelectDropdownProps>;
export interface SliderRuleCardProps {
    label: string;
    value: number;
    min?: number;
    max?: number;
    unit?: string;
    accent?: 'mint' | 'azure' | 'coral';
    onChange: (value: number) => void;
}
/** Deep navy rule slider card with live tabular-nums readout. */
export declare const SliderRuleCard: React.FC<SliderRuleCardProps>;
export interface GeoTooltipProps {
    text: string;
    tone?: 'navy' | 'light';
    className?: string;
}
/** Geometric speech tooltip with centered bottom pointer arrow. */
export declare const GeoTooltip: React.FC<GeoTooltipProps>;
export interface ToastBannerProps {
    variant?: 'success' | 'alert' | 'navy';
    message: string;
    actionLabel?: string;
    onAction?: () => void;
}
/** Floating bento toast notification with polygonal status icon & pill action. */
export declare const ToastBanner: React.FC<ToastBannerProps>;
export interface LinearProgressProps {
    label: string;
    value: number;
    color?: 'mint' | 'azure' | 'coral';
    dark?: boolean;
}
/** Capsule progress bar with percentage readout. */
export declare const LinearProgress: React.FC<LinearProgressProps>;
export interface AlertBannerProps {
    message: string;
    actionLabel?: string;
    onAction?: () => void;
}
/** Pastel azure sparkle recommendation strip with pill CTA. */
export declare const AlertBanner: React.FC<AlertBannerProps>;
export interface EmptyStateProps {
    title: string;
    actionLabel?: string;
    onAction?: () => void;
}
/** Centered Soft-Geo empty state card with Squircle + Hexagon illustration. */
export declare const EmptyState: React.FC<EmptyStateProps>;
