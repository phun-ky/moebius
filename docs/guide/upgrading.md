# Upgrading

## From 3.0 to 3.1

3.1 brings the changes planned for 3.0 that missed the 3.0.0 release. Some of
them can break code that worked with 3.0, so check each one below.

### Node.js 22.12 or newer

`engines.node` is now `>=22.12.0`. Möbius is ES modules only. CommonJS code
loads it with `require()`, which works for ES modules from Node.js 22.12. On
22.9 to 22.11, `require('@phun-ky/moebius')` threw `ERR_REQUIRE_ESM` even
though 3.0 claimed to support those versions. `import` works as before.

```js
// CommonJS, Node.js 22.12 or newer
const { default: Moebius } = require('@phun-ky/moebius');
```

### No default color names

Without `colorNames`, `Moebius()` used to fetch about 32,000 names from a
deprecated third-party service and log a warning. It no longer fetches
anything: without `colorNames`, every color's `name` is `''`, the same as
`colorNames: false`. If you use color names, fetch a list and pass it:

```ts
import Moebius from '@phun-ky/moebius';

// 3.0: names came from https://color-names.herokuapp.com/v1/
// const { MoebiusColor } = await Moebius();

// 3.1: fetch a list and pass it
const response = await fetch(
  'https://cdn.jsdelivr.net/npm/color-name-list@14/dist/colornames.bestof.json'
);

if (!response.ok) throw new Error(`Color names: ${response.status}`);

const { MoebiusColor } = await Moebius({ colorNames: await response.json() });

console.log(new MoebiusColor('#ff9900').name);
```

Passing the URL as `colorNames`, serving your own copy, or installing
`color-name-list` works too; see [Getting a list of color names](./usage/#getting-a-list-of-color-names).
Without names, and with `colorNames: false`, nothing is requested.

### An exports map

`package.json` now has an `exports` map. It exposes the package itself and
`@phun-ky/moebius/package.json`, nothing else, so deep imports into the
package stop working:

```js
// 3.0
import Moebius from '@phun-ky/moebius/dist/moebius.js';

// 3.1
import Moebius from '@phun-ky/moebius';
```

Every type is exported from the package itself, so import types from
`@phun-ky/moebius` too, not from `dist/types`. An import map or a URL that
points straight at a file, as in [the browser without a bundler](#in-the-browser-without-a-bundler),
isn't affected.

## From 2.x to 3.0

Möbius 3.0.0 was released on 23 December 2026. It has one breaking change:
the libraries Möbius uses at runtime are installed with it instead of being
bundled into `dist/moebius.js`. The API is unchanged.

### With a bundler or in Node.js

Nothing changes in your code. Upgrade:

```shell
npm i --save @phun-ky/moebius@3
```

npm now installs `chroma-js` and `@phun-ky/typeof` along with Möbius. Your
`npm audit`, Dependabot and SBOM tools see them, their fixes reach you without
waiting for a Möbius release, and an app that also uses `chroma-js` ships one
copy of it instead of two.

### In the browser without a bundler

In 2.x, `dist/moebius.js` had no imports, so a page could load it straight
from `node_modules`:

```html
<!-- 2.x -->
<script type="module">
  import Moebius from '/node_modules/@phun-ky/moebius/dist/moebius.js';
</script>
```

In 3.0 it imports `chroma-js` and `@phun-ky/typeof` by name, and the browser
needs to be told where they are. Use an import map:

```html
<!-- 3.0 -->
<script type="importmap">
  {
    "imports": {
      "@phun-ky/moebius": "/node_modules/@phun-ky/moebius/dist/moebius.js",
      "chroma-js": "/node_modules/chroma-js/index.js",
      "@phun-ky/typeof": "/node_modules/@phun-ky/typeof/dist/typeof.js"
    }
  }
</script>
<script type="module">
  import Moebius from '@phun-ky/moebius';
</script>
```

Or load Möbius from a CDN that resolves the imports for you:

```html
<script type="module">
  import Moebius from 'https://esm.sh/@phun-ky/moebius@3';
  // or 'https://cdn.jsdelivr.net/npm/@phun-ky/moebius@3/+esm'
</script>
```

### Licence notices

`dist/THIRD_PARTY_LICENSES.txt` is no longer published. It listed the
licences of the bundled libraries; they are now installed packages that carry
their own licences, which licence checkers pick up from `node_modules`.

### What's not changing

- Every export, option and return value is the same as in 2.3.
- Color names: Möbius now matches the nearest color name with its own code
  instead of the `nearest-color` package. Property tests check that it picks
  the same name as `nearest-color` for any list of names and any color.
- Requirements: ES modules, Node.js 22.9.0 or newer.

### Deprecated

Calling `Moebius()` without `colorNames` still fetches names from a
third-party service and logs a warning. Pass `colorNames` now; see
[Color names](./usage/#color-names). The default fetch stops in 3.1
([#184](https://github.com/phun-ky/moebius/issues/184)).

### Getting help

Open an [issue](https://github.com/phun-ky/moebius/issues). The full list of
changes is in the
[changelog](https://github.com/phun-ky/moebius/blob/main/CHANGELOG.md).
