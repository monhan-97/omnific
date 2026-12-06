# @omnific/icons

## 0.2.1

### Patch Changes

- Republish so `@omnific/utils` resolves to a concrete version instead of the `workspace:*` protocol leaked by `npm publish`.

## 0.2.0

### Minor Changes

- adbccad: Add sidebar navigation icons from Lucide artwork: `LayoutDashboard`, `Users`, `Shield`, `Menu`, `ScrollText`, `LogIn`, `History`, `CircleUser`, and `Settings`.
- adbccad: Add `CircleCheck`, `CircleX`, `Info`, and `CircleAlert` status icons from Lucide artwork for success, error, info, and warning feedback.

### Patch Changes

- adbccad: Add `ChevronLeft` from Lucide artwork for leftward navigation and sidebar collapse controls.
- adbccad: Clarify that barrel imports are tree-shaken under production bundlers, while per-icon paths remain available.
- adbccad: Add `UserCog` from Lucide artwork for role configuration, and remove unused `Shield`.

## 0.1.6

### Patch Changes

- Add `ChevronRight` icon.

## 0.1.4

### Patch Changes

- 3dc86d5: Update `@swc/helpers` to `0.5.24`.
- Updated dependencies [3dc86d5]
  - @omnific/utils@0.6.0

## 0.1.3

### Patch Changes

- Updated dependencies
  - @omnific/utils@0.5.0

## 0.1.2

### Patch Changes

- Republish so `@omnific/utils` resolves to a concrete version instead of the `workspace:*` protocol leaked by `npm publish`.

## 0.1.1

### Patch Changes

- 5d1e4bf: Generate icon artwork keys with `uniqueId` from `@omnific/utils`, which becomes a runtime dependency of the package.

## 0.1.0

### Minor Changes

- Add the initial React icon package with eye, eye-off, and loading icons.
