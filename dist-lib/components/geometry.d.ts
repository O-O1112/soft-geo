import React from 'react';
export type GeoShapeKind = 'circle' | 'squircle' | 'hex' | 'diamond' | 'star' | 'leaf';
export type GeoAccentTone = 'azure' | 'navy' | 'mint' | 'coral' | 'amber' | 'indigo';
export interface GeoShapeProps extends React.HTMLAttributes<HTMLDivElement> {
    shape?: GeoShapeKind;
    tone?: GeoAccentTone;
    size?: number;
}
/** Pure soft-geometric silhouette primitive with subtle inner emblem. */
export declare const GeoShape: React.FC<GeoShapeProps>;
export type GeoContainerVariant = 'ticket' | 'chamfer' | 'arch' | 'notched';
export interface GeoContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: GeoContainerVariant;
    badge?: string;
}
/** Asymmetric or notched soft-geometric card container (Ticket, Chamfer, Arch, Notched). */
export declare const GeoContainer: React.FC<GeoContainerProps>;
export type MascotMood = 'normal' | 'happy' | 'alert' | 'angry';
export interface MascotCloudProps extends React.HTMLAttributes<HTMLDivElement> {
    mood?: MascotMood;
    size?: number;
}
/** Soft-Geo signature geometric Cloud mascot with breathing float, natural blink & elastic squish. */
export declare const MascotCloud: React.FC<MascotCloudProps>;
export type GeoAvatarShape = 'circle' | 'squircle' | 'hex' | 'leaf';
export type GeoAvatarStatus = 'protected' | 'warning' | 'blocked' | 'azure' | 'none';
export interface GeoAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    shape?: GeoAvatarShape;
    status?: GeoAvatarStatus;
    size?: number;
    initials?: string;
}
/** Geometric Avatar frame supporting Circle, Squircle, SoftHex, and Leaf contours. */
export declare const GeoAvatar: React.FC<GeoAvatarProps>;
export type GeoIconPreset = 'plus' | 'lock' | 'bolt' | 'spark' | 'search' | 'close';
export interface GeoIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    shape?: GeoAvatarShape;
    tone?: GeoAccentTone;
    preset?: GeoIconPreset;
    size?: number;
}
/** Multi-contour geometric icon action button. */
export declare const GeoIconButton: React.FC<GeoIconButtonProps>;
