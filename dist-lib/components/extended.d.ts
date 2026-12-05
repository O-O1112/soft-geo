import React from 'react';
import { GeoShapeKind } from './geometry';
import { StatusTone } from './data';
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
export declare const GeoAccordion: React.FC<GeoAccordionProps>;
export interface GeoDrawerProps {
    open: boolean;
    onClose: () => void;
    title: string;
    placement?: 'right' | 'bottom';
    children: React.ReactNode;
}
/** Slide-over side Drawer or mobile BottomSheet with soft pill handle. */
export declare const GeoDrawer: React.FC<GeoDrawerProps>;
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
export declare const CommandPalette: React.FC<CommandPaletteProps>;
export interface BentoTableRow {
    id: string;
    name: string;
    category: string;
    duration: string;
    tone: StatusTone;
    status: string;
}
/** Rounded Bento data table with tabular durations and status pills. */
export declare const BentoTable: React.FC<{
    rows: BentoTableRow[];
}>;
/** Circular pill pagination control. */
export declare const GeoPagination: React.FC<{
    totalPages: number;
    currentPage: number;
    onChange: (page: number) => void;
}>;
export interface TimelineNode {
    time: string;
    title: string;
    detail?: string;
    shape?: GeoShapeKind;
}
/** Vertical dashed timeline paired with geometric milestone nodes. */
export declare const GeoTimeline: React.FC<{
    items: TimelineNode[];
}>;
export interface DateRangePickerProps {
    selectedRange: [number, number];
    onChange: (range: [number, number]) => void;
}
/** Pill-styled geometric calendar range & time-window selector. */
export declare const DateRangePicker: React.FC<DateRangePickerProps>;
export interface PopoverMenuProps {
    triggerLabel?: string;
    actions: {
        label: string;
        onClick: () => void;
        danger?: boolean;
    }[];
}
/** Toggleable floating contextual menu with upward geometric pointer. */
export declare const PopoverMenu: React.FC<PopoverMenuProps>;
export interface TokenSwatchCardProps {
    name: string;
    cssVar: string;
    value: string;
    darkText?: boolean;
}
/** Interactive click-to-copy design token swatch tile. */
export declare const TokenSwatchCard: React.FC<TokenSwatchCardProps>;
