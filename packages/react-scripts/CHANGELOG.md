# @omnific/react-scripts

## 0.5.5

### Patch Changes

- a764d41: Tighten import-x rules for type imports, cycles, and self-package imports; break react-scripts script context cycle; detect app-local @swc/helpers and declare it as an optional peer; require jotai ^3.1.

## 0.5.4

### Patch Changes

- 3dc86d5: Update Rspack, PostCSS, Tailwind CSS, Sass loader, and TypeScript checker tooling dependencies.
- Updated dependencies [3dc86d5]
  - @omnific/utils@0.6.0

## 0.5.3

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.5.0

## 0.5.2

### Patch Changes

- Close the Rspack compiler after production builds so the CLI exits cleanly once compilation completes.

## 0.5.1

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.4.0

## 0.5.0

### Minor Changes

- Enable persistent cache and lazy compilation in development, tighten production chunk splitting and CSS filenames, and update Rspack dependencies.

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.3.1

## 0.4.0

### Minor Changes

- Load Sass and Tailwind integrations only when their optional dependencies are installed.

## 0.3.0

### Minor Changes

- Add shared empty-value predicates and ref composition hooks, migrate React scripts to native Rspack utilities, and refresh lint and build dependencies.

  Remove the deprecated `isURLSearchParams` and `getEnv` aliases in favor of `isURLSearchParameters` and `getEnvironment`.

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.3.0

## 0.2.1

### Patch Changes

- Add request-level default `withCredentials` support, expose normalized utility names, and refresh package documentation.

  - `@omnific/request` now supports `createRequest({ withCredentials })` defaults that can be overridden per request.
  - `@omnific/store` exposes the clearer `AtomSetterArguments` type name for atom setter arguments.
  - `@omnific/utils` exposes `isURLSearchParameters` while keeping the root `isURLSearchParams` alias.
  - `@omnific/react-scripts` documents client environment helpers and keeps generated exports aligned with the linted source names.
  - `@omnific/types` updates its package file list for the renamed `utilities.ts` source.
  - `@omnific/eslint-config` and `@omnific/eslint-config-react` update lint plugin dependencies.

- Updated dependencies
  - @omnific/types@0.0.8

## 0.2.0

### Minor Changes

- Remove Less stylesheet support from the Rspack style pipeline. SCSS/Sass remains supported for style preprocessing.

  Update Rspack, Tailwind PostCSS, type checker, and ESLint-related dependencies.

## 0.1.8

### Patch Changes

- Update Rspack, Tailwind PostCSS, Less, and type checker dependencies.
