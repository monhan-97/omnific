import type { ComponentPropsWithRef, ComponentType } from 'react';

import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleAlert,
  CircleCheck,
  CircleUser,
  CircleX,
  EyeIcon,
  EyeOffIcon,
  History,
  Info,
  LayoutDashboard,
  LoadingIcon,
  LogIn,
  Menu,
  RotateCw,
  ScrollText,
  Search,
  Settings,
  SlidersHorizontal,
  UserCog,
  Users,
  X,
} from '@omnific/icons';

/**
 * Props passed to icons in the preview site.
 */
export type IconPreviewProps = ComponentPropsWithRef<'svg'> & {
  /**
   * Icon width and height in pixels.
   */
  size?: number | string;
  /**
   * SVG stroke width used by the preview render.
   */
  strokeWidth?: number | string;
  /**
   * Keeps the apparent stroke width stable when the icon is resized.
   */
  absoluteStrokeWidth?: boolean;
};

/**
 * Metadata required to render one preview card and details panel.
 */
export type IconEntry = {
  /**
   * Public component name exported by `@omnific/icons`.
   */
  name: string;
  /**
   * React icon component rendered by the preview site.
   */
  Component: ComponentType<IconPreviewProps>;
  /**
   * Short user-facing summary shown near the icon.
   */
  description: string;
  /**
   * Categories used to group the icon in the preview site.
   */
  categories: readonly string[];
  /**
   * Search terms describing common meanings of the icon.
   */
  keywords: readonly string[];
};

/**
 * Type-safe icon metadata used by the React preview app.
 */
export const iconEntries = [
  {
    name: 'ChevronLeft',
    Component: ChevronLeft,
    description: '表示向左收起、返回或进入上一级。',
    categories: ['Arrows', 'Navigation'],
    keywords: ['chevron', 'left', 'back', 'collapse', 'previous', 'sidebar'],
  },
  {
    name: 'ChevronRight',
    Component: ChevronRight,
    description: '表示向右展开或进入下一级菜单。',
    categories: ['Arrows', 'Navigation'],
    keywords: ['chevron', 'right', 'forward', 'expand', 'submenu', 'menu', 'sidebar'],
  },
  {
    name: 'ChevronUp',
    Component: ChevronUp,
    description: '表示向上展开或菜单选项。',
    categories: ['Arrows', 'Navigation'],
    keywords: ['chevron', 'up', 'expand', 'collapse', 'menu'],
  },
  {
    name: 'CircleAlert',
    Component: CircleAlert,
    description: '表示警告或需要注意的状态。',
    categories: ['Status', 'Notifications'],
    keywords: ['alert', 'warning', 'exclamation', 'caution', 'status'],
  },
  {
    name: 'CircleCheck',
    Component: CircleCheck,
    description: '表示成功或确认完成。',
    categories: ['Status', 'Notifications'],
    keywords: ['check', 'success', 'done', 'confirm', 'ok', 'status'],
  },
  {
    name: 'CircleUser',
    Component: CircleUser,
    description: '表示个人资料或当前用户。',
    categories: ['Account', 'Navigation'],
    keywords: ['profile', 'account', 'user', 'avatar', 'person'],
  },
  {
    name: 'CircleX',
    Component: CircleX,
    description: '表示错误或失败状态。',
    categories: ['Status', 'Notifications'],
    keywords: ['error', 'fail', 'close', 'cancel', 'status'],
  },
  {
    name: 'EyeIcon',
    Component: EyeIcon,
    description: '表示内容可见状态。',
    categories: ['Accessibility', 'Design'],
    keywords: ['view', 'watch', 'see', 'show', 'visible', 'preview'],
  },
  {
    name: 'EyeOffIcon',
    Component: EyeOffIcon,
    description: '表示内容隐藏状态。',
    categories: ['Accessibility', 'Design'],
    keywords: ['hide', 'hidden', 'invisible', 'privacy', 'visibility'],
  },
  {
    name: 'History',
    Component: History,
    description: '表示历史记录或操作回放。',
    categories: ['Time', 'Navigation'],
    keywords: ['history', 'time', 'clock', 'rewind', 'audit'],
  },
  {
    name: 'Info',
    Component: Info,
    description: '表示提示或信息说明。',
    categories: ['Status', 'Notifications'],
    keywords: ['info', 'information', 'help', 'notice', 'status'],
  },
  {
    name: 'LayoutDashboard',
    Component: LayoutDashboard,
    description: '表示工作台或仪表盘入口。',
    categories: ['Layout', 'Navigation'],
    keywords: ['dashboard', 'workspace', 'overview', 'home', 'layout'],
  },
  {
    name: 'LoadingIcon',
    Component: LoadingIcon,
    description: '表示正在加载。',
    categories: ['Status'],
    keywords: ['loading', 'progress', 'pending', 'refresh', 'spinner'],
  },
  {
    name: 'LogIn',
    Component: LogIn,
    description: '表示登录或进入系统。',
    categories: ['Account', 'Navigation'],
    keywords: ['login', 'signin', 'enter', 'auth', 'access'],
  },
  {
    name: 'Menu',
    Component: Menu,
    description: '表示菜单列表或菜单配置。',
    categories: ['Navigation', 'Layout'],
    keywords: ['menu', 'hamburger', 'navigation', 'list', 'bars'],
  },
  {
    name: 'RotateCw',
    Component: RotateCw,
    description: '表示重置或刷新操作。',
    categories: ['Arrows', 'Status'],
    keywords: ['rotate', 'refresh', 'reset', 'reload', 'clockwise'],
  },
  {
    name: 'ScrollText',
    Component: ScrollText,
    description: '表示日志或长文本记录。',
    categories: ['Files', 'Navigation'],
    keywords: ['log', 'scroll', 'text', 'document', 'audit'],
  },
  {
    name: 'Search',
    Component: Search,
    description: '表示搜索操作。',
    categories: ['Text', 'Navigation'],
    keywords: ['search', 'find', 'magnifier', 'lookup', 'query'],
  },
  {
    name: 'Settings',
    Component: Settings,
    description: '表示系统设置或配置入口。',
    categories: ['System', 'Navigation'],
    keywords: ['settings', 'gear', 'config', 'preferences', 'system'],
  },
  {
    name: 'SlidersHorizontal',
    Component: SlidersHorizontal,
    description: '表示筛选或自定义控件。',
    categories: ['Design', 'Development'],
    keywords: ['sliders', 'settings', 'filters', 'controls', 'adjust'],
  },
  {
    name: 'UserCog',
    Component: UserCog,
    description: '表示角色配置或用户权限设置。',
    categories: ['Account', 'System'],
    keywords: ['role', 'user', 'cog', 'settings', 'permission'],
  },
  {
    name: 'Users',
    Component: Users,
    description: '表示用户管理或多人账户。',
    categories: ['Account', 'Navigation'],
    keywords: ['users', 'people', 'accounts', 'team', 'members'],
  },
  {
    name: 'X',
    Component: X,
    description: '表示关闭或清除操作。',
    categories: ['Math', 'Navigation'],
    keywords: ['close', 'clear', 'dismiss', 'cancel', 'remove'],
  },
] satisfies IconEntry[];
