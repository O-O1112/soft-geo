import React from 'react';
import { SoftGeoEdition, SoftGeoMotion } from './motion';
export type VersionSplashVariant = 'story' | 'vector' | 'neon';
export declare const VERSION_SPLASH_VARIANTS: {
    id: VersionSplashVariant;
    label: string;
}[];
export interface VersionSplashBannerProps {
    version?: string;
    variant?: VersionSplashVariant;
    onVariantChange?: (variant: VersionSplashVariant) => void;
    allowVariantSwitch?: boolean;
    editionLabel?: string;
    subtitle?: string;
    className?: string;
}
/**
 * Wide Inkscape-inspired vector splash banner with sculptural oversized version typography (`1.5`).
 */
export declare const VersionSplashBanner: React.FC<VersionSplashBannerProps>;
export interface SoftGeoWelcomeModalProps {
    open: boolean;
    onClose: () => void;
    version?: string;
    initialVariant?: VersionSplashVariant;
    edition: SoftGeoEdition;
    onEditionChange: (edition: SoftGeoEdition) => void;
    motion: SoftGeoMotion;
    onMotionChange: (motion: SoftGeoMotion) => void;
    showOnStartup?: boolean;
    onShowOnStartupChange?: (checked: boolean) => void;
    onQuickStart?: (edition: SoftGeoEdition) => void;
    primaryActionLabel?: string;
    repoUrl?: string;
    figmaUrl?: string;
    extraSettingsSlot?: React.ReactNode;
}
/**
 * Full Inkscape-inspired 3-tab Welcome & Version Release Dialog powered by Soft-Geo tokens.
 */
export declare const SoftGeoWelcomeModal: React.FC<SoftGeoWelcomeModalProps>;
