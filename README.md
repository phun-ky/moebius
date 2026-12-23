# `möbius`

![logo](./docs/public/logo/logo-ring.png)

> Generate harmonious, customizable color palettes from a single base color - instantly and programmatically.

[![Commitizen friendly](https://img.shields.io/badge/commitizen-friendly-brightgreen.svg)](http://commitizen.github.io/cz-cli/) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-green.svg)](http://makeapullrequest.com) [![SemVer 2.0](https://img.shields.io/badge/SemVer-2.0-green.svg)](http://semver.org/spec/v2.0.0.html) ![npm version](https://img.shields.io/npm/v/@phun-ky/moebius) ![issues](https://img.shields.io/github/issues/phun-ky/moebius) ![license](https://img.shields.io/npm/l/@phun-ky/moebius) ![size](https://img.shields.io/bundlephobia/min/@phun-ky/moebius) ![npm](https://img.shields.io/npm/dm/%40phun-ky/moebius) ![GitHub Repo stars](https://img.shields.io/github/stars/phun-ky/moebius) [![codecov](https://codecov.io/gh/phun-ky/moebius/graph/badge.svg?token=VA91DL7ZLZ)](https://codecov.io/gh/phun-ky/moebius) [![build](https://github.com/phun-ky/moebius/actions/workflows/check.yml/badge.svg)](https://github.com/phun-ky/moebius/actions/workflows/check.yml) [![OpenSSF Best Practices](https://www.bestpractices.dev/projects/15830/badge)](https://www.bestpractices.dev/projects/15830) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/phun-ky/moebius/badge)](https://scorecard.dev/viewer/?uri=github.com/phun-ky/moebius)

- [`möbius`](#möbius)
  - [About](#about)
  - [Quickstart](#quickstart)
  - [Features](#features)
  - [Requirements](#requirements)
  - [Documentation](#documentation)
  - [Try it online](#try-it-online)
  - [Contributing](#contributing)
  - [License](#license)
  - [Changelog](#changelog)
  - [Sponsor me](#sponsor-me)

## About

Möbius is a color palette generation tool designed for developers and designers who need quick, consistent, and attractive color schemes. It supports a wide variety of palette types and exports color data in multiple formats - RGB, HSL, LAB, CMYK, and more - making it ideal for both web design and data visualization.

## Quickstart

```shell
npm i --save @phun-ky/moebius
```

```ts
import Moebius from '@phun-ky/moebius';

const { MoebiusColor, MoebiusPalettes } = await Moebius();

const palette = new MoebiusPalettes({
  baseColor: new MoebiusColor('#1e90ff'),
  secondaryColor: new MoebiusColor('#ff9900')
});

console.log(palette.colors.interpolate); // ['#1e90ff', '#9284fb', ...]
```

Colors get names only from a list you pass. Fetch one, for example the 5,000 best names from [color-name-list](https://github.com/meodai/color-names), and pass it as `colorNames`:

```ts
const response = await fetch(
  'https://cdn.jsdelivr.net/npm/color-name-list@14/dist/colornames.bestof.json'
);
const { MoebiusColor } = await Moebius({ colorNames: await response.json() });

console.log(new MoebiusColor('#ff9900').name);
```

For palette types, options, color names and the full API, see the documentation at [möbius.dev](https://möbius.dev).

## Features

- Generate palettes using:
  - Interpolation
  - Luminance shifts
  - Monochromatic, Complementary, Analogous, Triadic, Tetradic, etc.
- Output in multiple color spaces: RGB, HSL, LCH, CMYK, etc.
- Randomized or lightness-corrected options
- Diverging palette support
- TypeScript-friendly API

## Requirements

Möbius is ES modules only. In Node.js it needs 22.12.0 or newer, where CommonJS code can also load it with `require()`.

## Documentation

Checkout the documentation at [https://möbius.dev](https://möbius.dev).

## Try it online

You can check out the online-generator at [moebius.wtf](https://moebius.wtf/).

## Contributing

Want to contribute? Please read the [CONTRIBUTING.md](https://github.com/phun-ky/moebius/blob/main/CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](https://github.com/phun-ky/moebius/blob/main/CODE_OF_CONDUCT.md)

## License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/phun-ky/moebius/blob/main/LICENSE) file for details.

## Changelog

See the [CHANGELOG.md](https://github.com/phun-ky/moebius/blob/main/CHANGELOG.md) for details on the latest updates.

## Sponsor me

I'm an Open Source evangelist, creating stuff that does not exist yet to help get rid of secondary activities and to enhance systems already in place, be it documentation or web sites.

The sponsorship is an unique opportunity to alleviate more hours for me to maintain my projects, create new ones and contribute to the large community we're all part of :)

[Support me on GitHub Sponsors](https://github.com/sponsors/phun-ky).

![logo](./docs/public/logo/logo-ring.png)
