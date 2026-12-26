const HEX = /^#(?:[\da-f]{3}|[\da-f]{6})$/iu;

const channel = (hex: string, index: number): number => {
    const size = hex.length / 3;
    const digits = hex.slice(index * size, (index + 1) * size);
    const level = Number.parseInt(digits.padEnd(2, digits), 16);
    const share = level / 255;

    if (share <= 0.04045) return share / 12.92;

    return ((share + 0.055) / 1.055) ** 2.4;
};

/** Black or white, whichever is easier to read on the colour. See-through colours take the theme's text colour. */
export const textColourOn = (colour: string): string => {
    const isHex = HEX.test(colour);

    if (!isHex) return 'var(--mat-sys-on-surface)';

    const hex = colour.slice(1);
    const luminance = 0.2126 * channel(hex, 0) + 0.7152 * channel(hex, 1) + 0.0722 * channel(hex, 2);

    // At this luminance, black and white have the same contrast.
    return luminance > 0.179 ? '#000' : '#fff';
};
