// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ListItemIcon, ListItemText } from '../../list';
import { menuGroupPrefixCls } from '../constants';
import { MenuGroup } from '../MenuGroup';
import { MenuItem } from '../MenuItem';
import { MenuList } from '../MenuList';

afterEach(cleanup);

describe('MenuGroup', () => {
  it('throws when rendered outside MenuList', () => {
    expect(() =>
      render(
        <MenuGroup title='Docs' value='docs'>
          <MenuItem>Guide</MenuItem>
        </MenuGroup>,
      ),
    ).toThrow('MenuGroup must be used within a MenuList.');
  });

  it('expands and collapses through uncontrolled openKeys', () => {
    render(
      <MenuList defaultOpenKeys={['docs']}>
        <MenuGroup title='Docs' value='docs'>
          <MenuItem>Guide</MenuItem>
        </MenuGroup>
        <MenuGroup title='Settings' value='settings'>
          <MenuItem>Profile</MenuItem>
        </MenuGroup>
      </MenuList>,
    );

    expect(screen.getByText('Guide')).toBeInTheDocument();
    expect(screen.getByText('Profile')).toBeInTheDocument();
    expect(document.querySelectorAll(`.${menuGroupPrefixCls}[data-open]`)).toHaveLength(1);

    fireEvent.click(screen.getByRole('menuitem', { name: 'Settings' }));

    expect(document.querySelectorAll(`.${menuGroupPrefixCls}[data-open]`)).toHaveLength(2);

    fireEvent.click(screen.getByRole('menuitem', { name: 'Docs' }));

    expect(screen.getByRole('menuitem', { name: 'Docs' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(screen.getByText('Guide')).toBeInTheDocument();
    expect(screen.getByText('Profile')).toBeInTheDocument();
  });

  it('keeps controlled openKeys until the parent updates', () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <MenuList openKeys={['docs']} onOpenChange={onOpenChange}>
        <MenuGroup title='Docs' value='docs'>
          <MenuItem>Guide</MenuItem>
        </MenuGroup>
        <MenuGroup title='Settings' value='settings'>
          <MenuItem>Profile</MenuItem>
        </MenuGroup>
      </MenuList>,
    );

    fireEvent.click(screen.getByRole('menuitem', { name: 'Settings' }));

    expect(onOpenChange).toHaveBeenCalledWith(['docs', 'settings']);
    expect(document.querySelectorAll(`.${menuGroupPrefixCls}[data-open]`)).toHaveLength(1);

    rerender(
      <MenuList openKeys={['docs', 'settings']} onOpenChange={onOpenChange}>
        <MenuGroup title='Docs' value='docs'>
          <MenuItem>Guide</MenuItem>
        </MenuGroup>
        <MenuGroup title='Settings' value='settings'>
          <MenuItem>Profile</MenuItem>
        </MenuGroup>
      </MenuList>,
    );

    expect(document.querySelectorAll(`.${menuGroupPrefixCls}[data-open]`)).toHaveLength(2);
  });

  it('keeps collapsed children mounted and marks the panel inert', () => {
    render(
      <MenuList>
        <MenuItem>Home</MenuItem>
        <MenuGroup title='Docs' value='docs'>
          <MenuItem>Guide</MenuItem>
        </MenuGroup>
      </MenuList>,
    );

    expect(screen.getByRole('menuitem', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Docs' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(screen.getByText('Guide')).toBeInTheDocument();
    expect(document.querySelector(`.${menuGroupPrefixCls}-list`)).toHaveAttribute('inert');

    fireEvent.click(screen.getByRole('menuitem', { name: 'Docs' }));

    expect(document.querySelector(`.${menuGroupPrefixCls}`)).toHaveAttribute('data-open', 'true');
    expect(document.querySelector(`.${menuGroupPrefixCls}-list`)).not.toHaveAttribute('inert');
  });

  it('marks the group when a descendant item is selected', () => {
    const { container } = render(
      <MenuList defaultOpenKeys={['docs']} defaultSelectedKey='guide'>
        <MenuGroup title='Docs' value='docs'>
          <MenuItem value='guide'>Guide</MenuItem>
        </MenuGroup>
      </MenuList>,
    );

    expect(screen.getByRole('menuitem', { name: 'Guide' })).toHaveAttribute(
      'data-selected',
      'true',
    );
    expect(container.querySelector(`.${menuGroupPrefixCls}:has([data-selected='true'])`)).not.toBeNull();
  });

  it('renders composed title content without wrapping non-string titles', () => {
    render(
      <MenuList>
        <MenuGroup
          title={
            <>
              <ListItemIcon aria-hidden='true'>S</ListItemIcon>
              <ListItemText>System</ListItemText>
            </>
          }
          value='system'
        >
          <MenuItem>Users</MenuItem>
        </MenuGroup>
      </MenuList>,
    );

    const trigger = screen.getByRole('menuitem', { name: 'System' });

    expect(trigger.querySelector('.atelier-list-item-icon')).toHaveTextContent('S');
    expect(trigger.querySelector('.atelier-list-item-text')).toHaveTextContent('System');
  });

  it('forwards the group aria-label to the trigger button', () => {
    render(
      <MenuList>
        <MenuGroup aria-label='System' title={<ListItemIcon>S</ListItemIcon>} value='system'>
          <MenuItem>Users</MenuItem>
        </MenuGroup>
      </MenuList>,
    );

    expect(screen.getByRole('menuitem', { name: 'System' })).toBeInTheDocument();
  });

  it('does not pin the group arrow to a separate muted color', () => {
    const themePath = path.join(path.dirname(fileURLToPath(import.meta.url)), '../styles/theme.scss');
    const themeSource = readFileSync(themePath, 'utf8');

    // 箭头默认继承 trigger 文字色，不单独绑 --color-fg-muted。
    expect(themeSource).not.toMatch(/&-arrow\s*\{[^}]*color:\s*var\(--color-fg-muted\)/);
  });
});
