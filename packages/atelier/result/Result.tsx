import { CircleAlert, CircleCheck, CircleX, Info } from '@omnific/icons';
import { clsx } from 'clsx';

import { resultPrefixCls } from './constants';
import type { ResultProps, ResultStatus } from './types';

const STATUS_ICONS = {
  success: CircleCheck,
  error: CircleX,
  info: Info,
  warning: CircleAlert,
} as const satisfies Record<ResultStatus, typeof Info>;

/**
 * 操作结果与页面状态反馈。
 */
export function Result(props: ResultProps) {
  const {
    children,
    className,
    extra,
    icon,
    ref,
    status = 'info',
    style,
    subTitle,
    title,
    ...rest
  } = props;

  const StatusIcon = STATUS_ICONS[status];

  return (
    <div
      {...rest}
      className={clsx(resultPrefixCls, className)}
      data-status={status}
      ref={ref}
      style={style}
    >
      <div className={`${resultPrefixCls}-icon`}>
        {icon ?? <StatusIcon aria-hidden size='1em' />}
      </div>
      {title && <div className={`${resultPrefixCls}-title`}>{title}</div>}
      {subTitle && <div className={`${resultPrefixCls}-subtitle`}>{subTitle}</div>}
      {children && <div className={`${resultPrefixCls}-body`}>{children}</div>}
      {extra && <div className={`${resultPrefixCls}-extra`}>{extra}</div>}
    </div>
  );
}
