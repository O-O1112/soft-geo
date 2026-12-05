import React from 'react';
export type SoftGeoEdition = 'focus' | 'creative' | 'night-ops' | 'wellness' | 'editorial';
export type SoftGeoMotion = 'elastic' | 'calm' | 'playful' | 'off';
export interface EditionMeta {
    id: SoftGeoEdition;
    name: string;
    tagline: string;
    scenario: string;
    defaultMotion: SoftGeoMotion;
    previewColors: [string, string, string];
    importPath: string;
}
export declare const SOFT_GEO_EDITIONS: EditionMeta[];
export declare const SOFT_GEO_MOTIONS: {
    id: SoftGeoMotion;
    label: string;
    desc: string;
}[];
interface SoftGeoContextValue {
    edition: SoftGeoEdition;
    motion: SoftGeoMotion;
}
export interface SoftGeoProviderProps {
    edition?: SoftGeoEdition;
    motion?: SoftGeoMotion;
    applyToRoot?: boolean;
    children: React.ReactNode;
}
/** Provides edition theme & kinetic motion preset to the component tree and optional :root element. */
export declare const SoftGeoProvider: React.FC<SoftGeoProviderProps>;
export declare function useSoftGeo(): SoftGeoContextValue;
export {};
