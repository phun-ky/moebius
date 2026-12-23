# Changelog

## [3.1.0](https://github.com/phun-ky/moebius/compare/3.0.0...3.1.0) (2026-12-23)

### Documentation

* ✏️ add the 3.0 release banners ([9991b36](https://github.com/phun-ky/moebius/commit/9991b363215d188be918a5da93e45d129e7cfdf3)), closes [#217](https://github.com/phun-ky/moebius/issues/217)
* ✏️ add the 3.0 upgrading guide and support policy ([7a8e020](https://github.com/phun-ky/moebius/commit/7a8e0202c26a163fe04d0c846fa09118cbc554be)), references [#216](https://github.com/phun-ky/moebius/issues/216)

### Feature

* 🎸 add an exports map ([c48dee9](https://github.com/phun-ky/moebius/commit/c48dee9551c583c499d66e82615989cbeebea6c8)), references [#183](https://github.com/phun-ky/moebius/issues/183)
* 🎸 check input at the API boundary ([2f6f63d](https://github.com/phun-ky/moebius/commit/2f6f63d95b3731bc5f60261a22e10e64e9cdfb2b)), references [#215](https://github.com/phun-ky/moebius/issues/215)
* 🎸 require Node.js 22.12 for require() of the ES module ([89b720b](https://github.com/phun-ky/moebius/commit/89b720b4994b378cf86ede6777b8b4dbddd7ed7f)), references [#209](https://github.com/phun-ky/moebius/issues/209)
* 🎸 stop fetching color names by default ([e9dca0d](https://github.com/phun-ky/moebius/commit/e9dca0dbf8dece110775b37b7c309afbeabc43d2)), references [#184](https://github.com/phun-ky/moebius/issues/184)

## [3.0.0](https://github.com/phun-ky/moebius/compare/2.3.1...3.0.0) (2026-12-23)

### ⚠ BREAKING CHANGES

* chroma-js and @phun-ky/typeof are installed as
  dependencies and imported by dist/moebius.js. With a bundler, nothing
  changes. Without one, load moebius through an import map or a CDN that
  resolves bare imports (such as esm.sh or jsDelivr's +esm).
  dist/THIRD_PARTY_LICENSES.txt is no longer published.

### Tasks

* 🤖 bump eslint-config-phun-ky from 2.0.10 to 3.0.0 ([8553913](https://github.com/phun-ky/moebius/commit/8553913a0ee6086cc4b008c87f7c932b004af35f))
* 🤖 bump the minor-and-patch group across 1 directory with 7 updates ([b0c3578](https://github.com/phun-ky/moebius/commit/b0c3578340989a0b342fa03770a24b1bcb6971b6))
* 🤖 eslint-config-phun-ky 3.0.3 ([a0281e1](https://github.com/phun-ky/moebius/commit/a0281e1d97b68dd878f0a7215b560c69798185ee))

### Documentation

* ✏️ describe the declared runtime dependencies ([b3ab174](https://github.com/phun-ky/moebius/commit/b3ab174772c182342404e295cc2dad1dcd85b592)), references [#204](https://github.com/phun-ky/moebius/issues/204)

### Feature

* 🎸 install chroma-js and @phun-ky/typeof instead of bundling them ([c641fa8](https://github.com/phun-ky/moebius/commit/c641fa837baadaff07f0baa69469ffaf9c82d7fe)), references [#204](https://github.com/phun-ky/moebius/issues/204)

### Refactoring

* 💡 match color names with moebius's own nearest color code ([92acc60](https://github.com/phun-ky/moebius/commit/92acc60f20c4ca3c5e2c170c907a3303ea422983)), references [#204](https://github.com/phun-ky/moebius/issues/204)

## [2.3.1](https://github.com/phun-ky/moebius/compare/2.3.0...2.3.1) (2026-12-01)

### Tasks

* 🤖 build with strict TypeScript ([b446237](https://github.com/phun-ky/moebius/commit/b446237c3c2ef01b50b6b224503ca0ebb02913cb)), references [#212](https://github.com/phun-ky/moebius/issues/212)
* 🤖 bump the minor-and-patch group across 1 directory with 3 updates ([35dd751](https://github.com/phun-ky/moebius/commit/35dd751115b561f99dd28b530737156335c030e5))
* 🤖 bump the minor-and-patch group across 1 directory with 8 updates ([8709860](https://github.com/phun-ky/moebius/commit/8709860b91bb28e7bdd3723307805b7cb206bfab))
* 🤖 bump the minor-and-patch group with 5 updates ([00ee830](https://github.com/phun-ky/moebius/commit/00ee83083f2b2da2cf83fba46b0bf049a9977688))
* 🤖 clear dependency advisories flagged by Scorecard ([e435caf](https://github.com/phun-ky/moebius/commit/e435cafc6fd380f7bad3cbcef510776125d9561f))
* 🤖 clear the development dependency alerts ([8d920ba](https://github.com/phun-ky/moebius/commit/8d920ba7d67dc0ec9925598b7b986a9c3704b126)), references [#213](https://github.com/phun-ky/moebius/issues/213)
* 🤖 commit new API pages in the release commit ([0ddebe8](https://github.com/phun-ky/moebius/commit/0ddebe8b5baf74efc3817a0dab280e1131852744)), references [#222](https://github.com/phun-ky/moebius/issues/222)
* 🤖 mark achieve_passing as Met ([31c277a](https://github.com/phun-ky/moebius/commit/31c277a47befa93550f5099cc38f2a73d5c8f668))
* 🤖 only ignore advisories present in the lockfile ([44b50b8](https://github.com/phun-ky/moebius/commit/44b50b8e95c8c20b8bfce4cb6c3b132e02abdf74))
* 🤖 render release banners, and add the 2.0 set ([b6aa3ed](https://github.com/phun-ky/moebius/commit/b6aa3ed979c08b7f5909481b35b55a1f5d4185f8))
* 🤖 use an HTTPS repository URL ([6cfb231](https://github.com/phun-ky/moebius/commit/6cfb231c90dfa780ab57a7eb6537b6250905f94f)), references [#135](https://github.com/phun-ky/moebius/issues/135) [#212](https://github.com/phun-ky/moebius/issues/212)

### Documentation

* ✏️ add governance and roadmap, and document development ([bbf8ba6](https://github.com/phun-ky/moebius/commit/bbf8ba64402c4c2d573791f10429f35b347edb2a)), references [#181](https://github.com/phun-ky/moebius/issues/181)
* ✏️ add the API pages for the types exported in 2.3.0 ([e905044](https://github.com/phun-ky/moebius/commit/e9050442e833fb8e9f56214332c916ab811e8409)), references [#222](https://github.com/phun-ky/moebius/issues/222)
* ✏️ add the OpenSSF Best Practices and Scorecard badges ([47abf11](https://github.com/phun-ky/moebius/commit/47abf11c6cb722f35e1970574c3ca6f8ddd33e01)), references [#182](https://github.com/phun-ky/moebius/issues/182)
* ✏️ favicon, sitemap and self-hosted social image for the docs site ([36d053c](https://github.com/phun-ky/moebius/commit/36d053c7c09b272c66bbb56a6749ee9afc0ec91f)), references [#214](https://github.com/phun-ky/moebius/issues/214)
* ✏️ keep the OpenSSF Best Practices answers in the repository ([4b1d61a](https://github.com/phun-ky/moebius/commit/4b1d61af301d428e48fa968c7474bdc994cfd187)), references [#182](https://github.com/phun-ky/moebius/issues/182)
* ✏️ README: add a quickstart ([f82feb8](https://github.com/phun-ky/moebius/commit/f82feb8f5b9f48a3ec745318e1f69783ccb0ec5b))
* ✏️ README: drop the Ukraine note ([7e6f81d](https://github.com/phun-ky/moebius/commit/7e6f81d69f1e8e9833439884eea9389c4674c420))
* ✏️ rewrite the security policy and add security insights ([dc93c0e](https://github.com/phun-ky/moebius/commit/dc93c0ea13ff70c862f3a0c30df11b17631fe70d)), references [#180](https://github.com/phun-ky/moebius/issues/180)
* ✏️ say where breaking changes for the next major go ([4afe28f](https://github.com/phun-ky/moebius/commit/4afe28f0e9cf19dfa048691c9eb188399bb35e04)), references [#215](https://github.com/phun-ky/moebius/issues/215)
* ✏️ say which check catches vulnerabilities in the bundled libraries ([e287b57](https://github.com/phun-ky/moebius/commit/e287b57037d7787c8fc60ed6ec02ac9967ba05c4)), references [#180](https://github.com/phun-ky/moebius/issues/180)
* ✏️ stop the docs sidebar collapsing between 1440 and 1919 px ([d0993f8](https://github.com/phun-ky/moebius/commit/d0993f8129073e4dfa981cd7a7ebf072c2aa659c)), references [#224](https://github.com/phun-ky/moebius/issues/224)

### Bug

* **deps:** update cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m ([9a73996](https://github.com/phun-ky/moebius/commit/9a739961d9c05bae87de7f85526272ba7d028f6a))

## [2.3.0](https://github.com/phun-ky/moebius/compare/2.2.5...2.3.0) (2026-10-23)

### Documentation

* ✏️ fix the guide examples ([859d32c](https://github.com/phun-ky/moebius/commit/859d32cc7350fb0cd10ed48c5e844c75ee79baa6)), references [#179](https://github.com/phun-ky/moebius/issues/179)
* ✏️ say in SECURITY.md that runtime libraries are bundled ([45c02b4](https://github.com/phun-ky/moebius/commit/45c02b40f05117e20f28a53b4a619d24e741c420)), references [#207](https://github.com/phun-ky/moebius/issues/207)
* ✏️ self-host the docs site's stylesheet ([55571f5](https://github.com/phun-ky/moebius/commit/55571f5e9bff747f6bb6ed307a325a13c6914ccc)), closes [#179](https://github.com/phun-ky/moebius/issues/179)

### Feature

* 🎸 export the MoebiusColor, MoebiusPalettes and MoebiusSVGHelper types ([8a28cf7](https://github.com/phun-ky/moebius/commit/8a28cf79e7cc62ae2bce93d4cecc9deae5ff6cbb)), references [#179](https://github.com/phun-ky/moebius/issues/179)

## [2.2.5](https://github.com/phun-ky/moebius/compare/2.2.4...2.2.5) (2026-10-23)

### Bug

* 🐛 publish TypeScript's own declarations ([388f9cb](https://github.com/phun-ky/moebius/commit/388f9cb820a1d5178df5ba2ccd651bc6d96a695f)), closes [#206](https://github.com/phun-ky/moebius/issues/206)

## [2.2.4](https://github.com/phun-ky/moebius/compare/2.2.3...2.2.4) (2026-10-23)

### Bug

* 🐛 publish the licences of the bundled libraries ([a8e43a6](https://github.com/phun-ky/moebius/commit/a8e43a669dcdca667d7452ca3445ed707df103fb)), closes [#202](https://github.com/phun-ky/moebius/issues/202)

## [2.2.3](https://github.com/phun-ky/moebius/compare/2.2.2...2.2.3) (2026-10-23)

### Tasks

* 🤖 publish the changelog and mark the package side-effect free ([edc9589](https://github.com/phun-ky/moebius/commit/edc95890254cd0d128bf4a6e7e137ac0313bb84e)), closes [#177](https://github.com/phun-ky/moebius/issues/177)

### Bug

* 🐛 stop installing the bundled libraries for consumers ([cdbff5d](https://github.com/phun-ky/moebius/commit/cdbff5dece0d395a075ddcf7ec514dbe6a3db7fe)), closes [#178](https://github.com/phun-ky/moebius/issues/178)

## [2.2.2](https://github.com/phun-ky/moebius/compare/2.2.1...2.2.2) (2026-10-23)

### Tasks

* 🤖 bump the minor-and-patch group across 1 directory with 7 updates ([43b1129](https://github.com/phun-ky/moebius/commit/43b11296a135b3c697015f1845ad4ddc574519d5))
* 🤖 remove unused devDependencies, delay Dependabot updates ([26c82d3](https://github.com/phun-ky/moebius/commit/26c82d39d68de63da089c83054457a364181980b)), closes [#187](https://github.com/phun-ky/moebius/issues/187)
* 🤖 stay on jsdom 29 in Dependabot ([14a5a98](https://github.com/phun-ky/moebius/commit/14a5a98f254c9908239b79d5198d02c55f8ff589)), references [#187](https://github.com/phun-ky/moebius/issues/187)

### Bug

* 🐛 type MoebiusColor from Moebius() as taking only the color ([afef776](https://github.com/phun-ky/moebius/commit/afef7769be9a5f1f91e0b38ad9565c85c8be95eb)), closes [#195](https://github.com/phun-ky/moebius/issues/195)
* 🐛 type toObject() and toFloat() by the requested color space ([7f3c3c5](https://github.com/phun-ky/moebius/commit/7f3c3c572304f55667cc793114fb790903c3873f)), closes [#196](https://github.com/phun-ky/moebius/issues/196)

## [2.2.1](https://github.com/phun-ky/moebius/compare/2.2.0...2.2.1) (2026-10-23)

### Bug

* 🐛 don't throw in dark mode when accent lists differ in length ([3728e32](https://github.com/phun-ky/moebius/commit/3728e32d5f1328efca1fa0b4039e8490dfba3459)), closes [#151](https://github.com/phun-ky/moebius/issues/151)
* 🐛 reverse a diverging luminance shift with reverseDirection ([35c75d6](https://github.com/phun-ky/moebius/commit/35c75d65f154d3c66bdd8b86ad06f6e9d43741c3)), closes [#152](https://github.com/phun-ky/moebius/issues/152)

## [2.2.0](https://github.com/phun-ky/moebius/compare/2.1.0...2.2.0) (2026-10-22)

### Feature

* 🎸 cache nearest color names, and allow colorNames: false ([d80df67](https://github.com/phun-ky/moebius/commit/d80df67e7b8f574e01fa75d80c3ffb5b33c2b56d)), closes [#149](https://github.com/phun-ky/moebius/issues/149)

## [2.1.0](https://github.com/phun-ky/moebius/compare/2.0.48...2.1.0) (2026-10-21)

### Feature

* 🎸 let Moebius() take color names or a URL ([247e738](https://github.com/phun-ky/moebius/commit/247e738f963df1536e5afeaf5a5669c349f14407)), closes [#146](https://github.com/phun-ky/moebius/issues/146)

## [2.0.48](https://github.com/phun-ky/moebius/compare/2.0.47...2.0.48) (2026-08-10)

### Tasks

* 🤖 bump the minor-and-patch group across 1 directory with 8 updates ([598d896](https://github.com/phun-ky/moebius/commit/598d89697ac3c5952cd8512eca66636e099ec324))

## [2.0.47](https://github.com/phun-ky/moebius/compare/2.0.46...2.0.47) (2026-07-12)

### Tasks

* 🤖 bump the minor-and-patch group across 1 directory with 12 updates ([49f5993](https://github.com/phun-ky/moebius/commit/49f5993748f7d77fdb8a2d24b76310fc12ae3ecd))

## [2.0.46](https://github.com/phun-ky/moebius/compare/2.0.45...2.0.46) (2026-05-26)

### Tasks

* 🤖 bump the minor-and-patch group with 5 updates ([7b9631b](https://github.com/phun-ky/moebius/commit/7b9631ba8e15772fc1585a20a8a5dcdc27b7cd43))

## [2.0.45](https://github.com/phun-ky/moebius/compare/2.0.44...2.0.45) (2026-05-18)

### Tasks

* 🤖 bump the major-updates group with 2 updates ([b692e44](https://github.com/phun-ky/moebius/commit/b692e44a3bbc8d9f1fbdcb7638aff4827f190c4b))
* 🤖 Update tooling chain ([b7237b6](https://github.com/phun-ky/moebius/commit/b7237b6adedf169ca3dd6c729bf7a50d8dcc0984))

## [2.0.44](https://github.com/phun-ky/moebius/compare/2.0.43...2.0.44) (2026-05-18)

### Tasks

* 🤖 bump the minor-and-patch group with 4 updates ([4d5e7d7](https://github.com/phun-ky/moebius/commit/4d5e7d7fc0b950b0a7e818e164fac1fd610ae59d))

## [2.0.43](https://github.com/phun-ky/moebius/compare/2.0.42...2.0.43) (2026-05-11)

### Tasks

* 🤖 bump the major-updates group across 1 directory with 6 updates ([f5075f8](https://github.com/phun-ky/moebius/commit/f5075f8ff398e62c2e73f21652031c4772dfd6c0))

### Bug

* 🐛 Satisfy strict class property initialization ([1626a3a](https://github.com/phun-ky/moebius/commit/1626a3a23f93f1bb23638a0c667516efd0160992))
* 🐛 Use correct tsconfig and update dep ([5fe634c](https://github.com/phun-ky/moebius/commit/5fe634c7d0412b880bdaaed23ec4621b49e79490))

## [2.0.42](https://github.com/phun-ky/moebius/compare/2.0.41...2.0.42) (2026-03-17)

### Tasks

* 🤖 bump the minor-and-patch group across 1 directory with 8 updates ([8346350](https://github.com/phun-ky/moebius/commit/83463509345513c749994e5cb2f3c3cd2add9ed5))

## [2.0.41](https://github.com/phun-ky/moebius/compare/2.0.40...2.0.41) (2026-03-02)

### Tasks

* 🤖 bump the minor-and-patch group with 4 updates ([64d6617](https://github.com/phun-ky/moebius/commit/64d66175f28ececb3f5597de1f22ec31463d7102))

## [2.0.40](https://github.com/phun-ky/moebius/compare/2.0.39...2.0.40) (2026-02-23)

### Tasks

* 🤖 bump the minor-and-patch group with 4 updates ([e6c1bcf](https://github.com/phun-ky/moebius/commit/e6c1bcfc05895c3ef4db48e0536a47b9c00faded))

## [2.0.39](https://github.com/phun-ky/moebius/compare/2.0.38...2.0.39) (2026-02-23)

### Tasks

* 🤖 bump putout from 41.25.1 to 42.0.13 in the major-updates group ([404a761](https://github.com/phun-ky/moebius/commit/404a761be8460e2ff0d573e4d1db8fbef06b4c2c))

## [2.0.38](https://github.com/phun-ky/moebius/compare/2.0.37...2.0.38) (2026-02-17)

### Tasks

* 🤖 bump the minor-and-patch group with 5 updates ([dbc549b](https://github.com/phun-ky/moebius/commit/dbc549b60a996b0303f92b35d5f089fc2ebb7660))

## [2.0.37](https://github.com/phun-ky/moebius/compare/2.0.36...2.0.37) (2026-02-12)

### Tasks

* 🤖 bump the major-updates group across 1 directory with 5 updates ([e0b79fe](https://github.com/phun-ky/moebius/commit/e0b79fe21727c993a1ce09789ba14c148e96d15d))
* 🤖 bump the major-updates group across 1 directory with 6 updates ([db45830](https://github.com/phun-ky/moebius/commit/db45830ce561acff040a9d316d8851520733a1a7))

### Refactoring

* 💡 Fix publish ([78af1e7](https://github.com/phun-ky/moebius/commit/78af1e74dbbdc2a68c74cc2b25a0712a8d6ea02a))
* 💡 Prepare for trusted publishing, replace glob ([c49fa26](https://github.com/phun-ky/moebius/commit/c49fa269aa2b32cc09b184b938c4e883110f90c5))

## [2.0.36](///compare/2.0.35...2.0.36) (2025-11-24)

## [2.0.35](https://github.com/phun-ky/moebius/compare/2.0.34...2.0.35) (2025-11-17)

### Tasks

* 🤖 bump @rollup/plugin-commonjs in the major-updates group ([01c5f4f](https://github.com/phun-ky/moebius/commit/01c5f4fe95d22c77ea64b550275979908a9f52f4))
* 🤖 bump the minor-and-patch group with 7 updates ([df155a2](https://github.com/phun-ky/moebius/commit/df155a23841bcf0d0e1be9d0b71e100bbdc38da9))
* 🤖 clean directory ([9ef4ada](https://github.com/phun-ky/moebius/commit/9ef4ada301e36d645066d028e6c0b6a19922191d))
* 🤖 reinstall ([51b331a](https://github.com/phun-ky/moebius/commit/51b331a38bf43b08022df9cec720f31e7bafccd7))

## [2.0.34](https://github.com/phun-ky/moebius/compare/2.0.33...2.0.34) (2025-10-27)

### Tasks

* 🤖 bump the minor-and-patch group with 5 updates ([a920328](https://github.com/phun-ky/moebius/commit/a92032832876bbe2297aec3900d2bdb0deb57848))

## [2.0.33](https://github.com/phun-ky/moebius/compare/2.0.32...2.0.33) (2025-10-20)

### Tasks

* 🤖 bump the minor-and-patch group with 8 updates ([75379aa](https://github.com/phun-ky/moebius/commit/75379aaa48ea5258737fee4be9f4c5f2aec743b7))
* 🤖 Reinstall with clean `package-lock.json` ([0ec554b](https://github.com/phun-ky/moebius/commit/0ec554b4cfdb4216bc53e1fe592457b81de9acf3))

### Documentation

* ✏️ Update links ([b9a39f1](https://github.com/phun-ky/moebius/commit/b9a39f178b7ac7528bf945128caca7781cbc5fa4))

### Bug

* 🐛 Typo ([1912d4a](https://github.com/phun-ky/moebius/commit/1912d4ad9bc006f61d692d8ef77abc02c6350385))

## [2.0.32](https://github.com/phun-ky/moebius/compare/2.0.31...2.0.32) (2025-10-13)

### Tasks

* 🤖 bump the minor-and-patch group with 5 updates ([c356075](https://github.com/phun-ky/moebius/commit/c35607530e6930ce7ea072127aaef8217e946954))

## [2.0.31](https://github.com/phun-ky/moebius/compare/2.0.30...2.0.31) (2025-10-11)

### Tasks

* 🤖 bump the major-updates group with 2 updates ([d097ac3](https://github.com/phun-ky/moebius/commit/d097ac3381cfa790a3fdd1575d17beea1b85aff8))

## [2.0.30](https://github.com/phun-ky/moebius/compare/2.0.29...2.0.30) (2025-10-11)

### Tasks

* 🤖 Add missing triggers for workflow ([a162e79](https://github.com/phun-ky/moebius/commit/a162e7948c21fefa9de7597810ecefcef386ca56))

### Bug

* 🐛 Use correct link to domain ([aff5411](https://github.com/phun-ky/moebius/commit/aff541160d2662beff04e3e6bd7b4830bcc9b12a))

## [2.0.29](https://github.com/phun-ky/moebius/compare/2.0.28...2.0.29) (2025-10-10)

### Tasks

* 🤖 Add `.vitepress` to `.gitignore` ([c2b0bf6](https://github.com/phun-ky/moebius/commit/c2b0bf6dcdfee7b7b14be242e8111cc163e3ef82))

### Documentation

* ✏️ Use correct links ([751a1b7](https://github.com/phun-ky/moebius/commit/751a1b772a4101a55cec592ea3f069b11d74094b))

## [2.0.28](https://github.com/phun-ky/moebius/compare/2.0.27...2.0.28) (2025-10-10)

### Documentation

* ✏️ Add doc site ([ce8d022](https://github.com/phun-ky/moebius/commit/ce8d02258c948173a641a83a16f0ad1f3afcd420))

## [2.0.27](https://github.com/phun-ky/moebius/compare/2.0.26...2.0.27) (2025-09-29)

### Tasks

* 🤖 bump the minor-and-patch group with 3 updates ([00ae077](https://github.com/phun-ky/moebius/commit/00ae07794f26c884b73e47feaf05c4083db8a24a))

## [2.0.26](https://github.com/phun-ky/moebius/compare/2.0.25...2.0.26) (2025-09-23)

### Tasks

* 🤖 bump the minor-and-patch group with 8 updates ([dff55d6](https://github.com/phun-ky/moebius/commit/dff55d6acdc37040d93ccabefbb382e3611cc49c))

## [2.0.25](https://github.com/phun-ky/moebius/compare/2.0.24...2.0.25) (2025-09-15)

### Tasks

* 🤖 bump the minor-and-patch group with 5 updates ([863aa65](https://github.com/phun-ky/moebius/commit/863aa65c44b0899b7086db7983206dd029396bde))

## [2.0.24](https://github.com/phun-ky/moebius/compare/2.0.23...2.0.24) (2025-09-09)

### Tasks

* 🤖 bump @phun-ky/typeof in the major-updates group ([32eb58f](https://github.com/phun-ky/moebius/commit/32eb58fde062b60ceb66aaf796aa5640e1c4ca1c))

## [2.0.23](https://github.com/phun-ky/moebius/compare/2.0.22...2.0.23) (2025-09-08)

### Tasks

* 🤖 bump the minor-and-patch group with 5 updates ([a2f1fbf](https://github.com/phun-ky/moebius/commit/a2f1fbf2b6f847359074c6522b4069aaeb917c54))

## [2.0.22](https://github.com/phun-ky/moebius/compare/2.0.21...2.0.22) (2025-09-01)

### Tasks

* 🤖 bump the minor-and-patch group with 5 updates ([d49f7c9](https://github.com/phun-ky/moebius/commit/d49f7c9a3afe06ef4f5851d4be153f2ca50a5461))

## [2.0.21](https://github.com/phun-ky/moebius/compare/2.0.20...2.0.21) (2025-08-26)

### Tasks

* 🤖 bump the minor-and-patch group with 9 updates ([0e2ac78](https://github.com/phun-ky/moebius/commit/0e2ac78b33995b904e6e0afffb2f0d40a3a5f39b))

## [2.0.20](https://github.com/phun-ky/moebius/compare/2.0.19...2.0.20) (2025-08-19)

### Tasks

* 🤖 bump the minor-and-patch group with 8 updates ([b6accd6](https://github.com/phun-ky/moebius/commit/b6accd6f007b18f675827eaa297c9693efe2bb02))

## [2.0.19](https://github.com/phun-ky/moebius/compare/2.0.18...2.0.19) (2025-08-11)

### Tasks

* 🤖 bump the minor-and-patch group with 6 updates ([17d637b](https://github.com/phun-ky/moebius/commit/17d637b76d21b287faf37da7e0de575335422f7c))

## [2.0.18](https://github.com/phun-ky/moebius/compare/2.0.17...2.0.18) (2025-08-04)

### Tasks

* 🤖 bump the minor-and-patch group with 7 updates ([c221fa0](https://github.com/phun-ky/moebius/commit/c221fa0fb86d09e3d793f96194e47acb9c814d57))

## [2.0.17](https://github.com/phun-ky/moebius/compare/2.0.16...2.0.17) (2025-07-28)

### Tasks

* 🤖 bump the minor-and-patch group with 10 updates ([3663ebf](https://github.com/phun-ky/moebius/commit/3663ebf0d0ea0f01af9f2b6c25f64cf7ecc7be9c))

## [2.0.16](https://github.com/phun-ky/moebius/compare/2.0.15...2.0.16) (2025-07-22)

### Tasks

* 🤖 bump the minor-and-patch group with 7 updates ([35aa99a](https://github.com/phun-ky/moebius/commit/35aa99a60641238d502b262cfed6f25b26553b38))

## [2.0.15](https://github.com/phun-ky/moebius/compare/2.0.14...2.0.15) (2025-07-20)

### Tasks

* 🤖 bump the minor-and-patch group with 6 updates ([005c298](https://github.com/phun-ky/moebius/commit/005c2982b5c543079fd2f8e2994a8e1e755517ac))

## [2.0.14](https://github.com/phun-ky/moebius/compare/2.0.13...2.0.14) (2025-07-07)

### Tasks

* 🤖 bump the minor-and-patch group across 1 directory with 9 updates ([d8afa70](https://github.com/phun-ky/moebius/commit/d8afa706a6e7b771c4204bd7adb79945c8d55ece))

## [2.0.13](https://github.com/phun-ky/moebius/compare/2.0.12...2.0.13) (2025-06-23)

### Tasks

* 🤖 bump the minor-and-patch group with 6 updates ([b2567ee](https://github.com/phun-ky/moebius/commit/b2567ee811882df446c11daf760e9ef5b3d44efd))

## [2.0.12](https://github.com/phun-ky/moebius/compare/2.0.11...2.0.12) (2025-06-16)

### Tasks

* 🤖 bump the minor-and-patch group across 1 directory with 9 updates ([8d624e1](https://github.com/phun-ky/moebius/commit/8d624e1db756b78f149c26953d394f908fea27a7))

## [2.0.11](https://github.com/phun-ky/moebius/compare/2.0.10...2.0.11) (2025-06-16)

### Tasks

* 🤖 bump @types/node in the major-updates group ([09e0e2d](https://github.com/phun-ky/moebius/commit/09e0e2dcf037f0b391906e07128f73cf865932d7))

## [2.0.10](https://github.com/phun-ky/moebius/compare/2.0.9...2.0.10) (2025-06-09)

### Tasks

* 🤖 bump the minor-and-patch group with 5 updates ([7ed7e89](https://github.com/phun-ky/moebius/commit/7ed7e898cab25f2cfaf2cd90befdd968bde4fd36))

## [2.0.9](https://github.com/phun-ky/moebius/compare/2.0.8...2.0.9) (2025-06-02)

### Tasks

* 🤖 bump the minor-and-patch group with 9 updates ([7ea834c](https://github.com/phun-ky/moebius/commit/7ea834c43203e3fe9bd783fbf8a41a7015ea03ee))

## [2.0.8](https://github.com/phun-ky/moebius/compare/2.0.7...2.0.8) (2025-05-26)

### Tasks

* 🤖 bump the minor-and-patch group with 5 updates ([59715e2](https://github.com/phun-ky/moebius/commit/59715e2564c19d8495f99f66a621419df3f74975))

## [2.0.7](https://github.com/phun-ky/moebius/compare/2.0.6...2.0.7) (2025-05-19)

### Documentation

* ✏️ Improve docs ([7f380ca](https://github.com/phun-ky/moebius/commit/7f380cacb8f9c10f1e02c0fefb9aa4cc58fa5a35))
* ✏️ Regenerate ([a02105e](https://github.com/phun-ky/moebius/commit/a02105e96d49eb00f978fbb5af57d91d8ee1af17))
* ✏️ Update `README.md` and `package.json` ([5593c83](https://github.com/phun-ky/moebius/commit/5593c83b2ae43e766d5cfb7242ce650f44222a87))

## [2.0.6](https://github.com/phun-ky/moebius/compare/2.0.5...2.0.6) (2025-05-19)

### Tasks

* 🤖 bump the minor-and-patch group with 6 updates ([bb6bef6](https://github.com/phun-ky/moebius/commit/bb6bef6ab708726c29c2bbf0fd16d1ab6eb68102))

## [2.0.5](https://github.com/phun-ky/moebius/compare/2.0.4...2.0.5) (2025-05-12)

### Tasks

* 🤖 bump the minor-and-patch group with 5 updates ([cfa3ad9](https://github.com/phun-ky/moebius/commit/cfa3ad97c2f084ca27918ba41c12bfd99cd748d0))

## [2.0.4](https://github.com/phun-ky/moebius/compare/2.0.3...2.0.4) (2025-05-12)

### Bug

* 🐛 Stringify the labels ([d66cfea](https://github.com/phun-ky/moebius/commit/d66cfeae7eab9ee298d065ae27f1b0299ec5e77b))

## [2.0.3](https://github.com/phun-ky/moebius/compare/2.0.2...2.0.3) (2025-05-08)

### Tasks

* 🤖 Adjust labels from workflows ([7c3952d](https://github.com/phun-ky/moebius/commit/7c3952dfb71412b3c38ee3195947221df7c2c43e))

### Documentation

* ✏️ Add site link ([f7909f0](https://github.com/phun-ky/moebius/commit/f7909f052eac3d693b7732ab6b1379632cd0988e))

## [2.0.2](https://github.com/phun-ky/moebius/compare/2.0.1...2.0.2) (2025-05-06)

### Tasks

* 🤖 Use new dep for eslint config ([60fc739](https://github.com/phun-ky/moebius/commit/60fc739ab0b53a5c88140bd756cbae4b3067e789))

## [2.0.1](https://github.com/phun-ky/moebius/compare/2.0.0...2.0.1) (2025-05-05)

### Tasks

* 🤖 bump the major-updates group across 1 directory with 7 updates ([4cecb98](https://github.com/phun-ky/moebius/commit/4cecb985636cacbecb0bed07a8dc7a5eadfe7849))
* 🤖 Reinstall ([293c6f2](https://github.com/phun-ky/moebius/commit/293c6f25870ec1846bd019034ad6a7614f301678))

## [2.0.0](https://github.com/phun-ky/moebius/compare/1.0.6...2.0.0) (2025-05-05)


### ⚠ BREAKING CHANGES

* 🧨 Forgot this in a previous change, but `darkmode` is now renamed to
`darkMode`

### Tasks

* 🤖 bump postcss from 8.4.36 to 8.4.38 ([da4d54d](https://github.com/phun-ky/moebius/commit/da4d54d7d35671f0904f7329397807d1e34003a3))
* 🤖 bump prettier from 3.5.1 to 3.5.3 in the minor-and-patch group ([712ffbe](https://github.com/phun-ky/moebius/commit/712ffbe75ebbb883801b65baaf32bab0bc2915ad))
* 🤖 Disabled rules for markdown files ([94e6567](https://github.com/phun-ky/moebius/commit/94e65674c3d98e16c6feeb0ff093d5826c5d7a87))
* 🤖 Updated permissions for labeler ([7af2cd2](https://github.com/phun-ky/moebius/commit/7af2cd20ab7d5f599a6cc84c5907c5330ea9d940))


### Documentation

* ✏️ Update `README.md` ([3ad0785](https://github.com/phun-ky/moebius/commit/3ad0785afb08e803585aef754cda848f16a648e1))
* ✏️ Update documentation generation ([425849d](https://github.com/phun-ky/moebius/commit/425849d55ea7472cf757eae42fe2f2755e462da4))


### Refactoring

* 💡 First commit with new tooling ([0bdf9ad](https://github.com/phun-ky/moebius/commit/0bdf9ad1bb513c7684c245fe4b16fbdb42300f41))
* 💡 Use dep for type checking ([1a2cf39](https://github.com/phun-ky/moebius/commit/1a2cf393315e6071f498dbc159571017d26aa4f3))

## [1.0.6](https://github.com/phun-ky/moebius/compare/1.0.5...1.0.6) (2024-03-19)


### Tasks

* 🤖 bump postcss from 8.4.35 to 8.4.36 ([b57e16b](https://github.com/phun-ky/moebius/commit/b57e16bb647afc0649d5109ea4c7c925ae3bebb4))

## [1.0.5](https://github.com/phun-ky/moebius/compare/1.0.4...1.0.5) (2024-03-19)


### Tasks

* 🤖 bump putout from 35.5.1 to 35.7.5 ([59a716e](https://github.com/phun-ky/moebius/commit/59a716efa6d8cf562d98809923b9c2e6fb109a09))

## [1.0.4](https://github.com/phun-ky/moebius/compare/1.0.3...1.0.4) (2024-03-19)


### Tasks

* 🤖 bump typedoc-plugin-mdn-links from 3.1.17 to 3.1.18 ([39eec96](https://github.com/phun-ky/moebius/commit/39eec96a6554a3eef1371746b78b19904ffb48e2))

## [1.0.3](https://github.com/phun-ky/moebius/compare/1.0.2...1.0.3) (2024-03-19)


### Tasks

* 🤖 bump typedoc from 0.25.9 to 0.25.12 ([fb7b657](https://github.com/phun-ky/moebius/commit/fb7b6573780143066cb1b8d177939d0def1f3476))

## [1.0.2](https://github.com/phun-ky/moebius/compare/1.0.1...1.0.2) (2024-03-13)


### Tasks

* 🤖 bump stylus from 0.62.0 to 0.63.0 ([f79141a](https://github.com/phun-ky/moebius/commit/f79141aeefeb24ec90f69d82cca313d335d218d3))

## [1.0.1](https://github.com/phun-ky/moebius/compare/1.0.0...1.0.1) (2024-02-28)


### Tasks

* 🤖 Remove references to speccer ([e74ccf8](https://github.com/phun-ky/moebius/commit/e74ccf8e1cc666365f3c51a36644eae357da26d7))

## [1.0.0](https://github.com/phun-ky/moebius/compare/0.2.4...1.0.0) (2024-02-28)


### ⚠ BREAKING CHANGES

* 🧨 Exported functions `unitHSL` and `unitHSLFloat` are renamed to `UnitHSL`
and `UnitHSLFloat` to reflect the current nomenclature standard

### Tasks

* 🤖 Remove config file for postCSS ([976c269](https://github.com/phun-ky/moebius/commit/976c2698fa2a49d30c24764bb67083a0518e6bc9))
* 🤖 Update configuration files ([041902e](https://github.com/phun-ky/moebius/commit/041902e56528a2b51e2adf4caf203adda85d25ff))
* 🤖 Update dependencies and build to a more modern setup ([0adbf78](https://github.com/phun-ky/moebius/commit/0adbf7860ea229ec17576af807f11344ea3c3243))
* 🤖 Update workflows ([5586c46](https://github.com/phun-ky/moebius/commit/5586c465aaea7a4ef97ee8a41c009d1f86fc0320))


### Documentation

* ✏️ Fix typo ([03c774a](https://github.com/phun-ky/moebius/commit/03c774a1fd78b725d7dda0bc589e5455ff766887))
* ✏️ Update `README.md` and add community files ([213ee96](https://github.com/phun-ky/moebius/commit/213ee964db788a8012333d73c9c9587982d1f372))


### Refactoring

* 💡 Add try catch to return empty array ([6197a7d](https://github.com/phun-ky/moebius/commit/6197a7de2e9fc33ead4307754c4d873a5397d8dc))
* 💡 Rename `unitHSL` and `unitHSLFloat` ([de874d6](https://github.com/phun-ky/moebius/commit/de874d691b6967af87717c5ec581a01e6a6a8391))

## [0.2.4](https://github.com/phun-ky/moebius/compare/0.2.3...0.2.4) (2023-12-08)


### Bug

* 🐛 Direction of monochrome is opposite of palettes ([f103fb8](https://github.com/phun-ky/moebius/commit/f103fb8c8d2f49b6e75cc449d79fe1a40686f305))

## [0.2.3](https://github.com/phun-ky/moebius/compare/0.2.2...0.2.3) (2023-12-08)


### Documentation

* ✏️ Generate docs ([a9308f5](https://github.com/phun-ky/moebius/commit/a9308f5998159a3d627b66c33bf310cffd3e0a97))


### Bug

* 🐛 Remove darkmode from palettes ([53f6e56](https://github.com/phun-ky/moebius/commit/53f6e569a5d9680580ec6a7722dd02eee86b7eb5))

## [0.2.2](https://github.com/phun-ky/moebius/compare/0.2.1...0.2.2) (2023-12-08)


### Documentation

* ✏️ Generate docs ([934615a](https://github.com/phun-ky/moebius/commit/934615a8723506f1e747480d73422443c5f97a56))


### Bug

* 🐛 Remove paths check ([c5b9c57](https://github.com/phun-ky/moebius/commit/c5b9c578d7168598673ecb5cdc0a7d23c47380c0))
* 🐛 Use a separate `themes` property ([e37842f](https://github.com/phun-ky/moebius/commit/e37842f0e4a7fc63bd43bfb71fea1dc7aa916692))

## [0.2.1](https://github.com/phun-ky/moebius/compare/0.2.0...0.2.1) (2023-12-08)


### Documentation

* ✏️ Add missing docs ([8fd35ee](https://github.com/phun-ky/moebius/commit/8fd35ee7d50144ba5301b9e9b06d85eaab6514f0))
* ✏️ Generate documentation ([9d9bb1f](https://github.com/phun-ky/moebius/commit/9d9bb1f300a8f302c6346512e688d2fd131473dc))


### Bug

* 🐛 Forgot to hook darkmode palette up to `MoebiusPalettes` ([d1059dd](https://github.com/phun-ky/moebius/commit/d1059dd5feccacd093429fd242e747a77b3b2c36))

## [0.2.0](https://github.com/phun-ky/moebius/compare/0.1.4...0.2.0) (2023-12-08)


### Feature

* 🎸 Add new feature: `darkmode`-palette ([7b744c5](https://github.com/phun-ky/moebius/commit/7b744c5470875656b3dbc9b9cd9461b0fba23e97))

## [0.1.4](https://github.com/phun-ky/moebius/compare/0.1.3...0.1.4) (2023-12-05)


### Bug

* 🐛 Add missing `rgbFloat` and `hslFloat` ([127a407](https://github.com/phun-ky/moebius/commit/127a407ac17e4dc5b95472b6f527e4eeb78e8b29))
* 🐛 Guard against `NaN` ([c0cf948](https://github.com/phun-ky/moebius/commit/c0cf948c8446e6d07cbf8cb790b176ebb196e8bc))
* 🐛 Unique ([5b90bd4](https://github.com/phun-ky/moebius/commit/5b90bd4e4c9c951dfabe5a8ea08e28203c490ec7))

## [0.1.3](https://github.com/phun-ky/moebius/compare/0.1.2...0.1.3) (2023-11-27)


### Bug

* 🐛 Export types ([e080f5f](https://github.com/phun-ky/moebius/commit/e080f5fa136d9b4734be66b2a8fc137b7dc1f810))

## [0.1.2](https://github.com/phun-ky/moebius/compare/0.1.1...0.1.2) (2023-11-24)


### Documentation

* ✏️ Fix typo ([f7df087](https://github.com/phun-ky/moebius/commit/f7df087ba38fe74c89ae937245ff71b24fcde034))
* ✏️ Update keywords ([e947bf0](https://github.com/phun-ky/moebius/commit/e947bf00d1f9da4046426da753d2e0869bd6d424))

## [0.1.1](https://github.com/phun-ky/moebius/compare/0.1.0...0.1.1) (2023-11-24)


### Tasks

* 🤖 bump release-it and @release-it/conventional-changelog ([f2588d1](https://github.com/phun-ky/moebius/commit/f2588d15f27a833761c0946d37a2ad3aea2bd431))
* 🤖 Do not use fixed types ([49f746e](https://github.com/phun-ky/moebius/commit/49f746eca487c60277dc1d7f8f86439e78803587))
* 🤖 No need to expose `MoebiusAccentColors` ([3065878](https://github.com/phun-ky/moebius/commit/30658780afc1041ec0e1551d97aac3b2f41ff7da))
* 🤖 Remove dep ([37f41f6](https://github.com/phun-ky/moebius/commit/37f41f6112932625b99b2fa5679383a7d2a46d78))


### Documentation

* ✏️ Update `README.md`, add description to `package.json` ([5e79958](https://github.com/phun-ky/moebius/commit/5e79958593964de748d760720737414534e25a29))


### Bug

* 🐛 Use correct parameter type for color ([1b09722](https://github.com/phun-ky/moebius/commit/1b09722d87873d0f11cbaf61dc95bb56d1f01c6a))
* 🐛 Use default export ([8ac2444](https://github.com/phun-ky/moebius/commit/8ac24448076e511d49bc7142f0d894041551d68d))

## 0.1.0 (2023-11-23)


### Tasks

* 🤖 Update action deps ([ff2680f](https://github.com/phun-ky/moebius/commit/ff2680f0b14e4f48e167e6cc19ed5a1410c7448a))
* 🤖 use `@rollup/plugin-terser`, remove jest crap ([84cba5a](https://github.com/phun-ky/moebius/commit/84cba5aba2698a4f0e552df169f70df1c87e15a2))


### Feature

* 🎸 first version of `@phun-ky/moebius` ([dabb3e2](https://github.com/phun-ky/moebius/commit/dabb3e202a82b218d999647d39256470413a1445))


### Bug

* 🐛 reinstall ([0b7a594](https://github.com/phun-ky/moebius/commit/0b7a5943c8e8fe11ca7532de7c5ba1b1aed506f2))
