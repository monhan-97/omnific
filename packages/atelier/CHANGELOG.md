# @omnific/atelier

## 0.8.0

### Minor Changes

- d7c17c1: Add `Result` for centered operation and page status feedback, using `@omnific/icons` status icons for success/error/info/warning, custom `icon`, `extra` actions, and optional body content.

### Patch Changes

- d7c17c1: Use a light muted foreground in `antdDarkSystem` so secondary text and icons (such as sidebar collapse controls) remain readable on dark surfaces.
- d7c17c1: Allow `MenuGroup` title to render composed content such as `ListItemIcon` and `ListItemText` without forcing a string wrapper.
- Updated dependencies [adbccad]
- Updated dependencies [adbccad]
- Updated dependencies [adbccad]
- Updated dependencies [adbccad]
- Updated dependencies [adbccad]
  - @omnific/icons@0.2.0

## 0.7.0

### Minor Changes

- Add `Collapse` and `MenuGroup` with `openKeys` / `indent`, selected-descendant trigger highlighting via `:has`, and `mergeCssVars`. BREAKING: `useTransitionStatus` variants no longer accept a `custom` argument; enter/exit resolvers now receive only the element node.

### Patch Changes

- Updated dependencies
  - @omnific/icons@0.1.6

## 0.6.0

### Minor Changes

- 3dc86d5: Add `MenuItem`, `MenuList`, `ListItemIcon`, `ListItemText`, `useListNavigation`, and `useTypeahead`, including controlled single selection, roving tabindex navigation, typeahead search, list-level size propagation, and Ant Design light/dark system presets.

### Patch Changes

- 3dc86d5: Extract and slim WAAPI `useAnimate` into `@omnific/animate`. Add an ahooks-style `useUnmount` to `@omnific/hooks`, and switch atelier transitions off `motion`.
- Updated dependencies [3dc86d5]
- Updated dependencies [3dc86d5]
- Updated dependencies [3dc86d5]
- Updated dependencies [3dc86d5]
  - @omnific/animate@0.2.0
  - @omnific/hooks@0.3.0
  - @omnific/icons@0.1.4
  - @omnific/utils@0.6.0

## 0.5.1

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.5.0
  - @omnific/hooks@0.2.3
  - @omnific/icons@0.1.3

## 0.5.0

### Minor Changes

- 23e9970: BREAKING: Refactor the Atelier color theme runtime to use nested primitive and semantic token configuration. The public theme entry point is now `createTheme`, which resolves the provided theme config and returns the `cssVars` declared by that config; `createSystem` and `extendTheme` are no longer exported. The public color merging helpers are removed, existing default color keys remain unchanged, `styles.css` includes the default theme colors as a zero-specificity `:where(:root)` fallback, and every theme system is represented by its name plus the CSS variables declared in its config.

## 0.4.0

## 0.4.1

### Patch Changes

- Republish with resolved workspace dependency versions (fix accidental `workspace:*` on npm).

### Minor Changes

- 56fdacc: Ship default body typography and colors with open-source Chinese and English font defaults, plus border-box sizing from `styles.css`.
- 56fdacc: Split Button styling into independent `color` and `variant` props, replacing the previous single `variant` union with Ant Design-inspired values.

## 0.3.0

### Minor Changes

- Refactor `Box` to use extracted utility props with static layout and appearance classes, and move runtime theming to colors only through `defaultColors`, `defineColors`, and `mergeColors`. The previous token-category APIs, `styleFromTokens`, `defineTokens`, and `mergeTokens` are no longer exported.

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.4.0
  - @omnific/hooks@0.2.2
  - @omnific/icons@0.1.0

## 0.2.0

### Minor Changes

- Add a runtime theme system with token merging, CSS variable injection, theme hooks, and the `Box` component.

## 0.1.0

### Minor Changes

- Add the initial Atelier React component library with Button, transition helpers, semantic style tokens, and compiled CSS.

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.3.1
  - @omnific/icons@0.1.0
  - @omnific/hooks@0.2.1
