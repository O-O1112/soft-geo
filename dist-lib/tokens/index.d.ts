export interface SoftGeoTokenGroup {
    group: string;
    items: {
        name: string;
        cssVar: string;
        value: string;
        darkText?: boolean;
    }[];
}
export declare const SOFT_GEO_TOKENS: SoftGeoTokenGroup[];
export declare const SOFT_GEO_RADII: readonly [{
    readonly token: "--sg-radius-sm";
    readonly px: "12px";
    readonly role: "Inputs / Inner Tiles";
}, {
    readonly token: "--sg-radius-md";
    readonly px: "16px";
    readonly role: "Toasts / Sub-cards";
}, {
    readonly token: "--sg-radius-lg";
    readonly px: "24px";
    readonly role: "Compact Bento / Popovers";
}, {
    readonly token: "--sg-radius-xl";
    readonly px: "28px";
    readonly role: "Primary Bento Cards";
}, {
    readonly token: "--sg-radius-2xl";
    readonly px: "32px";
    readonly role: "Board / Shell Containers";
}, {
    readonly token: "--sg-radius-pill";
    readonly px: "999px";
    readonly role: "Buttons / Pills / Chips";
}];
export declare const SOFT_GEO_FIGMA: {
    readonly fileKey: "1Pszy0Kk7LFn0vNYvS0G2Y";
    readonly fileUrl: "https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y";
};
