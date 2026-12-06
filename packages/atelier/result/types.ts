import type { Override } from '@omnific/types';
import type { ComponentPropsWithRef, ReactNode } from 'react';

/**
 * Result 支持的状态值。
 */
export type ResultStatus = 'success' | 'error' | 'info' | 'warning';

/**
 * Result 自有属性。
 */
export interface ResultOwnProps {
  /**
   * 结果状态，决定默认图标与状态色。
   *
   * @default 'info'
   */
  status?: ResultStatus;
  /**
   * 主标题。
   */
  title?: ReactNode;
  /**
   * 副标题或补充说明。
   */
  subTitle?: ReactNode;
  /**
   * 自定义图标；传入后覆盖 `status` 默认图标。
   */
  icon?: ReactNode;
  /**
   * 操作区，通常放置按钮。
   */
  extra?: ReactNode;
}

/**
 * Result 组件属性。
 *
 * 使用 `interface` 扩展原生 div props，便于 Storybook Docgen 推断 Controls。
 */
export interface ResultProps extends Override<ComponentPropsWithRef<'div'>, ResultOwnProps> {}
