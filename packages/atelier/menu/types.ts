import type { Override } from '@omnific/types';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { ComponentSize } from '../types';

/**
 * MenuItem 自有属性。
 */
export interface MenuItemOwnProps {
  /**
   * 菜单项的唯一值，在 MenuList 中用于选中。
   */
  value?: string;
  /**
   * 是否禁用菜单项。
   */
  disabled?: boolean;
  /**
   * 是否处于选中状态。
   *
   * 在 MenuList 中且提供 `value` 时，由 MenuList 的 `selectedKey` 覆盖。
   */
  selected?: boolean;
  /**
   * 菜单项尺寸。
   *
   * @default 'default'
   */
  size?: ComponentSize;
  /**
   * 是否在菜单项底部显示分隔线。
   */
  divider?: boolean;
  /**
   * typeahead 使用的文本标签；缺省时读取菜单项 DOM 文本。
   *
   * 传入 `null` 可让该项不参与 typeahead；禁用项始终使用 `null`。
   */
  label?: string | null;
}

/**
 * MenuItem 组件属性。
 *
 * 使用 `interface` 扩展原生 button props，便于 Storybook Docgen 推断 Controls。
 */
export interface MenuItemProps
  extends Override<ComponentPropsWithRef<'button'>, MenuItemOwnProps> {}

/**
 * MenuGroup 自有属性。
 */
export interface MenuGroupOwnProps {
  /**
   * 对应 `MenuList.openKeys` 的唯一 key。
   */
  value: string;
  /**
   * 分组触发器内容。
   *
   * 传入字符串时自动包一层 `ListItemText`；传入 React 节点时可自行组合 `ListItemIcon` 与 `ListItemText`。
   */
  title: ReactNode;
}

/**
 * MenuGroup 组件属性。
 *
 * 使用 `interface` 扩展原生 div props，便于 Storybook Docgen 推断 Controls。
 */
export interface MenuGroupProps
  extends Override<ComponentPropsWithRef<'div'>, MenuGroupOwnProps> {}

/**
 * MenuList 自有属性。
 */
export interface MenuListOwnProps {
  /**
   * 受控选中项；不传表示非受控模式。
   */
  selectedKey?: string;
  /**
   * 非受控模式的初始选中项；缺省表示无选中项。
   */
  defaultSelectedKey?: string;
  /**
   * 选中项变化时触发，返回新的选中 key。
   */
  onSelect?: (selectedKey: string) => void;
  /**
   * 受控展开的 MenuGroup key 列表；不传表示非受控模式。
   */
  openKeys?: string[];
  /**
   * 非受控模式的初始展开 key 列表。
   *
   * @default []
   */
  defaultOpenKeys?: string[];
  /**
   * MenuGroup 展开态变化时触发，返回下一组 openKeys。
   */
  onOpenChange?: (openKeys: string[]) => void;
  /**
   * 菜单列表的统一尺寸，通过 CSS 变量继承给内部 MenuItem。
   *
   * MenuItem 自身的 `size` 覆盖该值；`default` 保留列表继承值。
   *
   * @default 'default'
   */
  size?: ComponentSize;
  /**
   * 嵌套 MenuGroup 每层缩进（单位 px），写入 CSS 变量 `--menu-group-indent`。
   *
   * 也可直接在 `style` / 主题中覆盖该变量。
   *
   * @default 16
   */
  indent?: number;
}

/**
 * MenuList 组件属性。
 *
 * 使用 `interface` 扩展原生 div props，便于 Storybook Docgen 推断 Controls。
 */
export interface MenuListProps
  extends Override<ComponentPropsWithRef<'div'>, MenuListOwnProps> {}
