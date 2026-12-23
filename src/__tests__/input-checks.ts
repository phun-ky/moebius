// Invalid input throws Möbius's own TypeError or RangeError at the API
// boundary (#215), through the classes Moebius() returns
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import Moebius from '../main';

const { MoebiusColor, MoebiusPalettes, MoebiusSVGHelper } = await Moebius();
const baseColor = new MoebiusColor('#1e90ff');
const secondaryColor = new MoebiusColor('#ff9900');
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const palettes = (options: any) =>
  new MoebiusPalettes({ baseColor, secondaryColor, ...options });

describe('input checks', () => {
  it('accepts numberOfColors from 2 to 1000', () => {
    assert.equal(palettes({ numberOfColors: 2 }).colors.interpolate.length, 2);
    assert.equal(
      palettes({ numberOfColors: 1000 }).colors.interpolate.length,
      1000
    );
  });

  it('throws RangeError for numberOfColors outside 2 to 1000 or not an integer', () => {
    for (const numberOfColors of [0, 1, -5, 2.5, NaN, Infinity, 1001]) {
      assert.throws(() => palettes({ numberOfColors }), RangeError);
    }
  });

  it('throws TypeError for numberOfColors that is not a number', () => {
    assert.throws(() => palettes({ numberOfColors: '8' }), TypeError);
  });

  it('checks options passed to palette methods too', () => {
    const built = palettes({});

    assert.throws(
      () => built.complement('#ff0000', { numberOfColors: Infinity }),
      RangeError
    );
    assert.throws(
      () =>
        built.interpolate('#000000', '#ffffff', {
          numberOfColors: 2.5
        } as never),
      RangeError
    );
    assert.throws(
      () =>
        built.luminanceShift(['#000000'], ['#ffffff'], {
          numberOfColors: Infinity
        } as never),
      RangeError
    );
  });

  it('throws RangeError for an unknown colorScaleMode', () => {
    assert.throws(() => palettes({ colorScaleMode: 'nope' }), RangeError);
    assert.ok(palettes({ colorScaleMode: 'oklch' }).colors.interpolate);
  });

  it('throws TypeError with the chroma-js error as cause for a bad divergentColor', () => {
    assert.throws(
      () => palettes({ diverging: true, divergentColor: 'nope' }),
      (error: Error) =>
        error instanceof TypeError && error.cause instanceof Error
    );
  });

  it('ignores a null divergentColor, as 3.0 did', () => {
    assert.ok(palettes({ divergentColor: null }).colors.luminanceShift);
  });

  it('accepts options as an instance of a class', () => {
    class PaletteOptions {
      baseColor = baseColor;
      secondaryColor = secondaryColor;
      numberOfColors = 4;
    }

    assert.equal(
      new MoebiusPalettes(new PaletteOptions()).colors.interpolate.length,
      4
    );
  });

  it('throws TypeError when baseColor or secondaryColor is not a MoebiusColor', () => {
    // @ts-expect-error: testing invalid input
    assert.throws(() => new MoebiusPalettes(), TypeError);
    // @ts-expect-error: testing invalid input
    assert.throws(() => new MoebiusPalettes({}), TypeError);
    assert.throws(
      // @ts-expect-error: testing invalid input
      () => new MoebiusPalettes({ baseColor: '#1e90ff', secondaryColor }),
      TypeError
    );
    assert.throws(
      () =>
        new MoebiusPalettes({
          baseColor,
          // @ts-expect-error: testing invalid input
          secondaryColor: { hex: 'nope' }
        }),
      TypeError
    );
  });

  it('throws TypeError with the chroma-js error as cause for a value that is not a color', () => {
    for (const color of [null, undefined, -1, '', 'not-a-color', {}]) {
      assert.throws(
        // @ts-expect-error: testing invalid input
        () => new MoebiusColor(color),
        (error: Error) =>
          error instanceof TypeError &&
          /^MoebiusColor must be a color/.test(error.message) &&
          error.cause instanceof Error
      );
    }
  });

  it('still reads numbers as colors', () => {
    // @ts-expect-error: numbers work at runtime, though the types leave them out
    assert.equal(new MoebiusColor(42).hex, '#00002a');
  });

  it('throws RangeError for a color space toObject() and toFloat() do not support', () => {
    assert.throws(() => baseColor.toObject('lab'), RangeError);
    assert.throws(() => baseColor.toFloat('nope'), RangeError);
    assert.equal(baseColor.toObject('hsl').h, baseColor.toObject('hsl').h);
    assert.equal(baseColor.toFloat().r, baseColor.toFloat('rgb').r);
  });

  it('checks getColorPiePaths arguments', () => {
    const svg = new MoebiusSVGHelper();

    // @ts-expect-error: testing invalid input
    assert.throws(() => svg.getColorPiePaths(null, 100), TypeError);

    for (const size of [0, -10, NaN, Infinity]) {
      assert.throws(
        () => svg.getColorPiePaths([['#ff0000']], size),
        RangeError
      );
    }

    assert.ok(svg.getColorPiePaths([['#ff0000']], 100));
  });
});
