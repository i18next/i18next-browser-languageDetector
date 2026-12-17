### Unreleased

- fix: the cookie detector no longer writes `cookieDomain` and the `cookieMinutes` expiry into the `cookieOptions` object you pass, so two detectors that share one `cookieOptions` object each write their own cookie (the second one wrote a persistent domain cookie instead of a host-only session cookie). Thanks @stopec [334](https://github.com/i18next/i18next-browser-languageDetector/pull/334)
- fix: with `lookupFromHashIndex`, the hash detector counts only the route segments before `?`, so `#/app?next=/fr` is no longer detected as `fr` (`#/app/de?next=/fr` still gives `de`). Thanks @stopec [335](https://github.com/i18next/i18next-browser-languageDetector/pull/335)

### 8.3.1

- fix: the cookie detector decodes the value it reads, so a language cached with an `@` (like `sr@latin`, stored as `sr%40latin`) is detected again on the next load instead of being dropped by the language code check. Thanks @SudeepGowda55 [330](https://github.com/i18next/i18next-browser-languageDetector/pull/330)
- fix: the `querystring` and `hash` detectors decode the value too, so `?lng=sr%40latin` (what `URLSearchParams` and `encodeURIComponent` write) is detected as `sr@latin`. A value that is not valid percent-encoding is still skipped.

### 8.3.0

- security: a detected language must now have the shape i18next 26.7 accepts for a language code from outside (its `isSafeLanguageCode`): letters, digits, `-`, `_`, `@` and `.` (no `..`), at most 128 characters. It replaces the list of XSS patterns, which missed values like `<b>x</b>` or `" onmouseover="x()` from the query string, a cookie or storage, which then became the language; apps put it into `<html lang="...">`. Compatibility note: a value with other characters (spaces, slashes, quotes) is now skipped and the next detector is used; codes like `en_US`, `zh_Hant_TW` or `sr@latin` still pass, and i18next 27 refuses such codes from outside as well.

### 8.2.4

- fix: `lookupFromSubdomainIndex` counts hostname labels again, so with `1`, `dev.en.example.com` is detected as `en`. Since 6.1.5 the index picked a regex group instead, and any index other than `0` returned a part of the domain (`en.exampl`, `example.com`). Index `0` (the default) works as before. Thanks @lprnmns [329](https://github.com/i18next/i18next-browser-languageDetector/pull/329)

### 8.2.3

- fix: the subdomain detector now detects language tags with script and region subtags, so `pt-BR.site.com`, `zh-Hans-CN.site.com`, `es-419.site.com` and `sr-Latn.site.com` are detected as `pt-BR`, `zh-Hans-CN`, `es-419` and `sr-Latn`. The pattern only accepted 2 to 5 word characters, without hyphens. Other subdomains like `staging` or preview deployment labels (`myapp-git-branch-team.vercel.app`) are still not taken for a language, and everything detected before is still detected. Thanks @lprnmns [328](https://github.com/i18next/i18next-browser-languageDetector/pull/328)

### 8.2.2

- fix: the path and hash detectors keep digits in a language segment, so `/es-419/` and `#/es-419` are detected as `es-419` instead of `es-` (which i18next resolved to `es`). Segments that start with a digit (`/2024/`) still yield no language, and `lookupFromPathIndex` / `lookupFromHashIndex` point at the same segments as before. Thanks @nk-batman21 [327](https://github.com/i18next/i18next-browser-languageDetector/pull/327)

### 8.2.1

- Add missing typescript definition for hash options [33154](https://github.com/i18next/i18next-browser-languageDetector/pull/315)

### 8.2.0

- feat: add support for hash detector [304](https://github.com/i18next/i18next-browser-languageDetector/issues/304)

### 8.1.0

- feat: add support for Partitioned cookies [303](https://github.com/i18next/i18next-browser-languageDetector/pull/303)

### 8.0.5

- check for common xss attack patterns on detected language

### 8.0.4

- fix localstorage check to try to address [297](https://github.com/i18next/i18next-browser-languageDetector/issues/297) [300](https://github.com/i18next/i18next-browser-languageDetector/pull/300)

### 8.0.3

- change localstorage check to try to address [297](https://github.com/i18next/i18next-browser-languageDetector/issues/297)

### 8.0.2

- fix for when passed services are null, should address [296](https://github.com/i18next/i18next-browser-languageDetector/issues/296)

### 8.0.1

- some environments, throws when accessing document.cookie

### 8.0.0

- chore: set browsers target to defaults [286](https://github.com/i18next/i18next-browser-languageDetector/pull/286)
- perf: use object deconstruction, optional chaining and hot path optimisations [287](https://github.com/i18next/i18next-browser-languageDetector/pull/287)

### 7.2.1

- fix: align addDetector impementation to type definition [282](https://github.com/i18next/i18next-browser-languageDetector/issues/282)

### 7.2.0

- fix: separate cjs and mjs typings

### 7.1.0

- introduce convertDetectedLanguage option

### 7.0.2

- simplify usage without i18next

### 7.0.1

- try to force esm moduel type for esm build [269](https://github.com/i18next/i18next-browser-languageDetector/issues/269)

### 7.0.0

- typescript fix for i18next v22

### 6.1.8

- fix export order for typescript [267](https://github.com/i18next/i18next-browser-languageDetector/issues/267)

### 6.1.7

- Types entries missing in package exports (Needed for Typescript >= 4.7 and moduleResolution="Node16"/"Nodenext") [266](https://github.com/i18next/i18next-browser-languageDetector/issues/266)

### 6.1.6

- define module exports in package.json

### 6.1.5

- lookup subdomain with localhost option [264](https://github.com/i18next/i18next-browser-languageDetector/pull/264)

### 6.1.4

- fix querystring lookup if happening after # [256](https://github.com/i18next/i18next-browser-languageDetector/issues/256)

### 6.1.3

- export DecetorOptions and CustomDetector types


### 6.1.2

- fix lookup return types [245](https://github.com/i18next/i18next-browser-languageDetector/issues/245)


### 6.1.1

- cookieOptions types [239](https://github.com/i18next/i18next-browser-languageDetector/pull/239)


### 6.1.0

- Type PluginOptions properly [235](https://github.com/i18next/i18next-browser-languageDetector/pull/235)


### 6.0.1

- optimize check for local storage and session storage [222](https://github.com/i18next/i18next-browser-languageDetector/pull/222)


### 6.0.0

- **BREAKING** rename lookupSessionStorage and add it to defaults [221](https://github.com/i18next/i18next-browser-languageDetector/pull/221)

### 5.0.1

- optimize cookie serialization and set sameSite to strict by default, to prepare for browser changes

### 5.0.0

- **BREAKING** needs i18next >= 19.5.0
- let i18next figure out which detected lng is best match

### 4.3.1

- typescript Updated typescript typings for DetectorOptions to align with current options [216](https://github.com/i18next/i18next-browser-languageDetector/pull/216)

### 4.3.0

- sessionStorage support [215](https://github.com/i18next/i18next-browser-languageDetector/pull/215)

### 4.2.0

- Add config option checkForSimilarInWhitelist [211](https://github.com/i18next/i18next-browser-languageDetector/pull/211)

### 4.1.1

- fix: pass cookieOptions with the cacheUserLang [205](https://github.com/i18next/i18next-browser-languageDetector/pull/205)

### 4.1.0

- feat: add cookieOptions for setting cookies [203](https://github.com/i18next/i18next-browser-languageDetector/pull/203)

### 4.0.2

- update index file to reflect build changes done in 4.0.0

### 4.0.1

- typescript: Use updated ts export default from i18next [194](https://github.com/i18next/i18next-browser-languageDetector/pull/194)

### 4.0.0

- removes deprecated jsnext:main from package.json
- Bundle all entry points with rollup bringing it up to same standard as [xhr-backend](https://github.com/i18next/i18next-xhr-backend/pull/314)
- **note:** dist/es -> dist/esm, dist/commonjs -> dist/cjs (individual files -> one bundled file)
- removes bower finally

### v3.1.1

- add default checkWhitelist: true

### v3.1.0

- Added option to prevent checking whitelist for detected languages `checkWhitelist: true` [190](https://github.com/i18next/i18next-browser-languageDetector/pull/190)

### v3.0.3

- Remove clutter from npm package [181](https://github.com/i18next/i18next-browser-languageDetector/pull/181)

### v3.0.2

- typescript: Fix types for `use()` module [180](https://github.com/i18next/i18next-browser-languageDetector/pull/180)

### v3.0.1

- typescript: fix types [165](https://github.com/i18next/i18next-browser-languageDetector/pull/165)

### v3.0.0

- typescript: add types [164](https://github.com/i18next/i18next-browser-languageDetector/pull/164)

### v2.2.4

- fix [157](https://github.com/i18next/i18next-browser-languageDetector/issues/157)

### v2.2.3

- fix [159](https://github.com/i18next/i18next-browser-languageDetector/pull/159)

### v2.2.2

- Lang by path: skip if language not found [159](https://github.com/i18next/i18next-browser-languageDetector/pull/159)

### v2.2.1

- fixes option validation in path lookup [158](https://github.com/i18next/i18next-browser-languageDetector/issues/158)
- fixes lookup from href for subdomain [157](https://github.com/i18next/i18next-browser-languageDetector/issues/157)

### v2.2.0

- add detector for path and subdomain [PR153](https://github.com/i18next/i18next-browser-languageDetector/pull/153) and [PR152](https://github.com/i18next/i18next-browser-languageDetector/pull/152)

### v2.1.1

- support for fallback language in form of object [151](https://github.com/i18next/i18next-browser-languageDetector/issues/151)

### v2.1.0

- add .js for browser import implementation [PR147](https://github.com/i18next/i18next-browser-languageDetector/pull/147)

### v2.0.0

- [BREAKING] options.excludeCacheFor (array of language codes; default ['cimode']): if a language maps a value in that list the language will not be written to cache (eg. localStorage, cookie). If you use lng cimode in your tests and require it to be cached set the option to false or empty array
