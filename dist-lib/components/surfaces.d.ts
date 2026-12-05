import React from 'react';
import { GeoIconButton } from './geometry';
export type BentoSurface = 'light' | 'navy' | 'subtle';
export interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
    surface?: BentoSurface;
    padding?: 'sm' | 'md' | 'lg';
}
/** Primary rounded Soft-Geo Bento container with edition-aware radius and kinetic hover elevation. */
export declare const BentoCard: React.FC<BentoCardProps>;
export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    active?: boolean;
    onRemove?: () => void;
    dotColor?: string;
}
/** Pill filter chip supporting active highlight and optional dismiss button. */
export declare const Chip: React.FC<ChipProps>;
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
export declare const GeoModal: React.FC<GeoModalProps>;
export interface GeoNavbarProps {
    brand?: string;
    items?: {
        id: string;
        label: string;
    }[];
    activeId?: string;
    onSelect?: (id: string) => void;
    searchValue?: string;
    onSearchChange?: (val: string) => void;
    rightSlot?: React.ReactNode;
}
/** Pill-accent top navigation bar with Cloud mascot, links, search pill, and Avatar. */
export declare const GeoNavbar: React.FC<GeoNavbarProps>;
export interface GeoSidebarRailProps {
    activeIndex?: number;
    onSelect?: (index: number) => void;
    items?: {
        label: string;
        icon?: React.ReactNode;
    }[];
    className?: string;
}
/** Deep-navy vertical navigation rail with squircle icon tiles. */
export declare const GeoSidebarRail: React.FC<GeoSidebarRailProps>;
export interface GeoTabsProps {
    tabs: {
        id: string;
        label: string;
    }[];
    activeId: string;
    onChange: (id: string) => void;
    className?: string;
}
/** Elevated-pill tab group inside canvas track. */
export declare const GeoTabs: React.FC<GeoTabsProps>;
export interface GeoBreadcrumbsProps {
    items: {
        label: string;
        onClick?: () => void;
    }[];
    className?: string;
}
/** Pill breadcrumb trail highlighting the active current crumb in Electric Azure. */
export declare const GeoBreadcrumbs: React.FC<GeoBreadcrumbsProps>;
export { GeoIconButton };
