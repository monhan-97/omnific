# @omnific/eslint-config

## 2.2.0

### Minor Changes

- a764d41: Tighten import-x rules for type imports, cycles, and self-package imports; break react-scripts script context cycle; detect app-local @swc/helpers and declare it as an optional peer; require jotai ^3.1.

## 2.1.3

### Patch Changes

- 3dc86d5: Update TypeScript ESLint, import, Unicorn, and globals dependencies to their latest compatible versions.

## 2.1.2

### Patch Changes

- Disable `unicorn/prefer-smaller-scope` so type declarations can stay at module scope when that reads better.
- Enable `unicorn/no-unnecessary-boolean-comparison` to reject redundant comparisons against boolean literals.
- Enable `unicorn/no-declarations-before-early-exit` as a warning to encourage guard-clause early exits.
- Remove obsolete `unicorn/better-regex` and `unicorn/prevent-abbreviations` config entries.

## 2.1.1

### Patch Changes

- Disable `unicorn/consistent-boolean-name` and `unicorn/single-line-block-comment-style`, and refresh TypeScript ESLint and Unicorn dependencies.

## 2.1.0

### Minor Changes

- Prefer generating global ignores from the project `.gitignore` when present, and refresh TypeScript ESLint, Unicorn, globals, and the ESLint peer range.

## 2.0.6

### Patch Changes

- Disable `unicorn/no-null` and update TypeScript ESLint, Unicorn, and globals dependencies.

## 2.0.5

### Patch Changes

- Add shared empty-value predicates and ref composition hooks, migrate React scripts to native Rspack utilities, and refresh lint and build dependencies.

  Remove the deprecated `isURLSearchParams` and `getEnv` aliases in favor of `isURLSearchParameters` and `getEnvironment`.

## 2.0.4

### Patch Changes

- Add request-level default `withCredentials` support, expose normalized utility names, and refresh package documentation.

  - `@omnific/request` now supports `createRequest({ withCredentials })` defaults that can be overridden per request.
  - `@omnific/store` exposes the clearer `AtomSetterArguments` type name for atom setter arguments.
  - `@omnific/utils` exposes `isURLSearchParameters` while keeping the root `isURLSearchParams` alias.
  - `@omnific/react-scripts` documents client environment helpers and keeps generated exports aligned with the linted source names.
  - `@omnific/types` updates its package file list for the renamed `utilities.ts` source.
  - `@omnific/eslint-config` and `@omnific/eslint-config-react` update lint plugin dependencies.

## 2.0.3

### Patch Changes

- Update TypeScript ESLint, import-x, Unicorn, and globals dependencies.

## 2.0.2

### Patch Changes

- Update TypeScript ESLint, import resolver, and Unicorn ESLint dependencies while keeping newly noisy Unicorn rules disabled for compatibility.
