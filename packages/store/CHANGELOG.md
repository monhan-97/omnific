# @omnific/store

## 0.5.4

### Patch Changes

- a764d41: Tighten import-x rules for type imports, cycles, and self-package imports; break react-scripts script context cycle; detect app-local @swc/helpers and declare it as an optional peer; require jotai ^3.1.

## 0.5.3

### Patch Changes

- 3dc86d5: Update `mutative` to `2.0.2` and the `jotai` development dependency to `^3.0.2`.
- Updated dependencies [3dc86d5]
- Updated dependencies [3dc86d5]
- Updated dependencies [3dc86d5]
  - @omnific/hooks@0.3.0
  - @omnific/utils@0.6.0

## 0.5.2

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.5.0
  - @omnific/hooks@0.2.3

## 0.5.0

## 0.5.1

### Patch Changes

- Republish with resolved workspace dependency versions (fix accidental `workspace:*` on npm).

### Minor Changes

- Adapt draft updates to `mutative@2` via `makeCreator` (strict in development).

## 0.4.1

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.4.0
  - @omnific/hooks@0.2.2

## 0.4.0

### Minor Changes

- Raise the `jotai` peer dependency to v3.

  Consumers must upgrade to `jotai@^3`.

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.3.1
  - @omnific/hooks@0.2.1

## 0.3.0

### Minor Changes

- Replace Immer with Mutative for immutable store updates.

## 0.2.1

### Patch Changes

- Updated dependencies
  - @omnific/hooks@0.2.0
  - @omnific/utils@0.3.0

## 0.2.0

### Minor Changes

- Add request-level default `withCredentials` support, expose normalized utility names, and refresh package documentation.

  - `@omnific/request` now supports `createRequest({ withCredentials })` defaults that can be overridden per request.
  - `@omnific/store` exposes the clearer `AtomSetterArguments` type name for atom setter arguments.
  - `@omnific/utils` exposes `isURLSearchParameters` while keeping the root `isURLSearchParams` alias.
  - `@omnific/react-scripts` documents client environment helpers and keeps generated exports aligned with the linted source names.
  - `@omnific/types` updates its package file list for the renamed `utilities.ts` source.
  - `@omnific/eslint-config` and `@omnific/eslint-config-react` update lint plugin dependencies.

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.2.0

## 0.1.0

### Minor Changes

- Add Jotai store helpers for Immer-backed atoms, selectors, setter hooks, and default store access.

### Patch Changes

- Updated dependencies
  - @omnific/hooks@0.1.0
