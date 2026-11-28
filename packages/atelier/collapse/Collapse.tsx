import type { DOMKeyframesDefinition } from '@omnific/animate';
import { clsx } from 'clsx';

import { collapsePrefixCls } from './constants';
import type { CollapseProps } from './types';

import { EXITED, useTransitionStatus } from '../transition';
import type { TransitionStyles, Variant, VariantAlias } from '../transition/types';

/**
 * 生成折叠进出场关键帧。
 *
 * 进入时按内容实测像素（WAAPI 不能可靠动画到 `auto`）；退出时落到 collapsedSize。
 */
const getTransition = (custom: any, state: VariantAlias): Variant => {
  const { collapsedSize = 0, size } = custom;

  if (state === 'enter') {
    return (node: HTMLElement): DOMKeyframesDefinition => ({
      [size]: Math.max(size === 'width' ? node.scrollWidth : node.scrollHeight, collapsedSize),
    });
  }

  return { [size]: collapsedSize };
};

/**
 * 按方向折叠容器尺寸的过渡组件。
 */
export const Collapse = (props: CollapseProps) => {
  const {
    appear,
    children,
    className,
    collapsedSize = 0,
    duration,
    enter,
    exit,
    in: isOpen = false,
    onEnter,
    onEntered,
    onExit,
    onExited,
    orientation = 'vertical',
    ref,
    style,
    unmountOnExit,
    ...rest
  } = props;

  const isHorizontal = orientation === 'horizontal';
  const size = isHorizontal ? 'width' : 'height';
  const custom = { collapsedSize, size };

  const styles: TransitionStyles = {
    entering: {
      [size]: collapsedSize,
    },
    entered: {
      overflow: 'visible',
      [size]: isHorizontal ? 'fit-content' : 'auto',
    },
    exited: {
      [size]: collapsedSize,
    },
  };

  const { handleRef, isMounted, status } = useTransitionStatus({
    appear,
    duration,
    enter: enter ?? getTransition(custom, 'enter'),
    exit: exit ?? getTransition(custom, 'exit'),
    in: isOpen,
    onEnter,
    onEntered,
    onExit,
    onExited,
    ref,
    unmountOnExit,
  });

  if (!isMounted) return null;

  return (
    <div
      {...rest}
      className={clsx(collapsePrefixCls, className)}
      ref={handleRef}
      style={{
        display: isHorizontal ? 'inline-block' : undefined,
        overflow: 'hidden',
        visibility: status === EXITED && !isOpen && collapsedSize === 0 ? 'hidden' : undefined,
        ...styles[status],
        ...style,
      }}
    >
      {children}
    </div>
  );
};
