import { clsx } from 'clsx';
import { useId } from 'react';
import { ChevronRight } from '@omnific/icons';
import { isNil, isString } from '@omnific/utils';

import { menuGroupPrefixCls } from './constants';
import { MenuItem } from './MenuItem';
import type { MenuGroupProps } from './types';

import { Collapse } from '../collapse';
import { ListItemText } from '../list';
import { useListStateContext } from '../navigation/ListState';
import { useOpenKey } from '../navigation/useListState';

/**
 * 可折叠菜单分组，必须放在 MenuList 内，通过 openKeys 管理展开态。
 */
export const MenuGroup = (props: MenuGroupProps) => {
  const { 'aria-label': ariaLabel, children, className, title, value, ...rest } = props;

  const panelId = useId();

  const state = useListStateContext();

  const isOpen = useOpenKey(state, value);

  if (isNil(state)) {
    throw new Error('MenuGroup must be used within a MenuList.');
  }

  const titleContent = isString(title) ? <ListItemText>{title}</ListItemText> : title;

  return (
    <div {...rest} className={clsx(menuGroupPrefixCls, className)} data-open={isOpen || undefined}>
      <MenuItem
        aria-controls={panelId}
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        className={`${menuGroupPrefixCls}-trigger`}
        onClick={() => state.toggleOpenKey(value)}
      >
        {titleContent}
        <ChevronRight aria-hidden={true} className={`${menuGroupPrefixCls}-arrow`} size={14} />
      </MenuItem>
      <Collapse
        className={`${menuGroupPrefixCls}-list`}
        id={panelId}
        in={isOpen}
        inert={isOpen ? undefined : true}
        role='group'
      >
        {children}
      </Collapse>
    </div>
  );
};
