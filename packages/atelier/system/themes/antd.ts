import { createTheme } from '../create-theme';
import type { ThemeConfig } from '../types';

/**
 * Ant Design 6 Menu light 增量颜色。
 *
 * 只声明 MenuItem 使用且与 Atelier 默认主题不同的颜色；
 * 未声明的颜色由 `:root` 默认主题继承。
 */
export const antdLightTheme = {
  semanticTokens: {
    colors: {
      bg: {
        muted: 'rgba(0, 0, 0, 0.06)',
      },
      fg: {
        base: 'rgba(0, 0, 0, 0.88)',
        disabled: 'rgba(0, 0, 0, 0.25)',
      },
      border: {
        muted: 'rgba(5, 5, 5, 0.06)',
      },
      accent: {
        // antd light itemActiveBg（controlItemBgActive）
        muted: '#e6f4ff',
        border: '#91caff',
      },
    },
  },
} satisfies ThemeConfig;

/**
 * Ant Design 6 Menu `theme="dark"` 增量颜色。
 *
 * 使用 Menu 组件的 dark 皮肤，不采用 ConfigProvider darkAlgorithm。
 * 只声明 MenuItem 使用且与 Atelier 默认主题不同的颜色；
 * 未声明的颜色由 `:root` 默认主题继承。
 */
export const antdDarkTheme = {
  semanticTokens: {
    colors: {
      bg: {
        base: '#001529',
        muted: 'transparent',
      },
      fg: {
        base: 'rgba(255, 255, 255, 0.65)',
        // 次级文字与图标（如侧栏折叠按钮、ListItemIcon）在深色底上使用浅色
        muted: 'rgba(255, 255, 255, 0.45)',
        // MenuItem hover：antd dark itemHoverColor=#fff（默认 light 已把 inverted 改成深色）
        inverted: '#ffffff',
        disabled: 'rgba(255, 255, 255, 0.25)',
      },
      border: {
        muted: 'rgba(253, 253, 253, 0.12)',
      },
      accent: {
        fg: '#ffffff',
        // antd dark itemSelectedBg
        subtle: '#1677ff',
        // antd dark itemActiveBg
        muted: 'transparent',
        border: '#91caff',
      },
    },
  },
} satisfies ThemeConfig;

/**
 * Ant Design 6 light MenuItem system。
 */
export const antdLightSystem = createTheme('antd-light', antdLightTheme);

/**
 * Ant Design 6 dark MenuItem system。
 */
export const antdDarkSystem = createTheme('antd-dark', antdDarkTheme);
