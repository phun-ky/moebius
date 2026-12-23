import { isNumber, isString } from '@phun-ky/typeof';
import chroma from 'chroma-js';

import { MoebiusInterpolationMode } from '../types';

/** The modes chroma-js can interpolate in, as `colorScaleMode` accepts. */
const INTERPOLATION_MODES: readonly MoebiusInterpolationMode[] = [
  'hcl',
  'hsi',
  'hsl',
  'hsv',
  'lab',
  'lch',
  'lrgb',
  'oklab',
  'oklch',
  'rgb'
];
const MAX_COLORS = 1000;
const describe = (value: unknown): string =>
  isNumber(value) && !Number.isFinite(value)
    ? String(value)
    : (JSON.stringify(value) ?? String(value));

/**
 * Parse a color with chroma-js, with Möbius's own error if it isn't one.
 *
 * @param color - Any color chroma-js accepts.
 * @param where - What is being checked, for the message, e.g. `MoebiusColor`.
 * @returns The chroma-js color.
 * @throws {TypeError} If chroma-js can't read it; the chroma-js error is the
 *   `cause`.
 */
export const toChroma = (color: unknown, where: string): chroma.Color => {
  try {
    return chroma(color as string);
  } catch (error) {
    throw new TypeError(`${where} must be a color, got ${describe(color)}`, {
      cause: error
    });
  }
};

/**
 * Check the color space `toObject()` and `toFloat()` are asked for.
 *
 * @param method - The method, for the message.
 * @param type - The color space: `'rgb'`, `'hsl'` or left out.
 * @throws {RangeError} For any other value.
 */
export const checkColorSpace = (method: string, type: unknown): void => {
  if (type !== undefined && type !== 'rgb' && type !== 'hsl') {
    throw new RangeError(
      `${method}: type must be 'rgb' or 'hsl', got ${describe(type)}`
    );
  }
};

/**
 * Check palette options before any palette is built.
 *
 * @param options - The options, merged with the defaults.
 * @returns The same options.
 * @throws {TypeError} If `numberOfColors` isn't a number or `divergentColor`
 *   isn't a color.
 * @throws {RangeError} If `numberOfColors` isn't an integer from 2 to 1000, or
 *   `colorScaleMode` isn't a mode chroma-js interpolates in.
 */
export const checkPaletteOptions = <T extends Record<string, unknown>>(
  options: T
): T => {
  const { numberOfColors, colorScaleMode, divergentColor } = options;

  if (numberOfColors !== undefined) {
    if (!isNumber(numberOfColors)) {
      throw new TypeError(
        `numberOfColors must be a number, got ${describe(numberOfColors)}`
      );
    }

    if (
      !Number.isInteger(numberOfColors) ||
      numberOfColors < 2 ||
      numberOfColors > MAX_COLORS
    ) {
      throw new RangeError(
        `numberOfColors must be an integer from 2 to ${MAX_COLORS}, got ${describe(numberOfColors)}`
      );
    }
  }

  if (
    colorScaleMode !== undefined &&
    !INTERPOLATION_MODES.includes(colorScaleMode as MoebiusInterpolationMode)
  ) {
    throw new RangeError(
      `colorScaleMode must be one of ${INTERPOLATION_MODES.join(', ')}, got ${describe(colorScaleMode)}`
    );
  }

  // null is left alone, as 3.0 ignored it
  if (divergentColor != null) toChroma(divergentColor, 'divergentColor');

  return options;
};

/**
 * Check the options `MoebiusPalettes` is constructed with.
 *
 * @param options - What was passed to the constructor.
 * @throws {TypeError} If it isn't an object, or `baseColor` or
 *   `secondaryColor` isn't a `MoebiusColor`.
 */
export const checkPalettesInput = (options: unknown): void => {
  // Any object, so an instance of an options class works as it did in 3.0
  if (options === null || typeof options !== 'object') {
    throw new TypeError(
      'MoebiusPalettes options must be an object with baseColor and secondaryColor'
    );
  }

  for (const key of ['baseColor', 'secondaryColor']) {
    const color = (options as Record<string, unknown>)[key];
    const hex =
      color !== null && typeof color === 'object'
        ? (color as { hex?: unknown }).hex
        : undefined;

    if (!isString(hex)) {
      throw new TypeError(
        `MoebiusPalettes: ${key} must be a MoebiusColor, got ${describe(color)}`
      );
    }

    toChroma(hex, `MoebiusPalettes: ${key}.hex`);
  }
};
