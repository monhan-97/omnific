# @omnific/icons

React icon components for Omnific.

```tsx
import { LoadingIcon } from '@omnific/icons';

<LoadingIcon size={20} aria-label='Loading' />;
```

With `sideEffects: false` and ESM re-exports, unused icons are tree-shaken by
production bundlers (Rspack, Rollup, esbuild). Per-icon paths such as
`@omnific/icons/LoadingIcon` remain available when you want a direct module entry.

## Icon preview

The React preview app lives in `packages/icons/docs` (including `public`) and is deployed to GitHub Pages from `main`:

- Local dev: `pnpm --dir packages/icons docs:dev`
- Production build: `pnpm --dir packages/icons docs:build`
- Local production preview: `pnpm --dir packages/icons docs:preview`
- Online preview: https://monhan-97.github.io/omnific/
