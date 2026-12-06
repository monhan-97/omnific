import type { Override } from '@omnific/types';
import type { ComponentPropsWithRef } from 'react';

import type { TransitionOptions } from '../transition/types';

/**
 * 折叠方向。
 */
export type CollapseOrientation = 'horizontal' | 'vertical';

/**
 * Collapse 自有属性。
 */
export interface CollapseOwnProps {
  /**
   * 折叠后的宽度（`horizontal`）或高度（`vertical`）。
   *
   * @default 0
   */
  collapsedSize?: number;
  /**
   * 折叠方向。
   *
   * @default 'vertical'
   */
  orientation?: CollapseOrientation;
}

/**
 * 折叠过渡组件属性。
 *
 * 使用 `interface` 扩展原生 div props，便于 Storybook Docgen 推断 Controls。
 */
export interface CollapseProps
  extends Override<ComponentPropsWithRef<'div'>, TransitionOptions & CollapseOwnProps> {}
