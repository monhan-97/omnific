import { useState } from 'react';
import type { CSSProperties } from 'react';
import { hasValue } from '@omnific/utils';

import { ListItemText } from '@omnific/atelier/list';

import { MenuGroup } from '../MenuGroup';
import { MenuItem } from '../MenuItem';
import { MenuList } from '../MenuList';

const panelStyle: CSSProperties = {
  width: 280,
  padding: 12,
  background: 'var(--color-bg-panel)',
  border: '1px solid var(--color-border-muted)',
  borderRadius: 12,
};

const hintStyle: CSSProperties = {
  margin: '12px 0 0',
  color: 'var(--color-fg-muted)',
  fontSize: 12,
  lineHeight: 1.5,
};

/**
 * 展示 MenuList 非受控 openKeys 与多组同时展开。
 */
export const MenuListOpenKeysExample = () => (
  <div style={panelStyle}>
    <MenuList defaultOpenKeys={['docs']} defaultSelectedKey='guide'>
      <MenuItem value='home'>
        <ListItemText>首页</ListItemText>
      </MenuItem>
      <MenuGroup title='文档' value='docs'>
        <MenuItem value='guide'>
          <ListItemText>指南</ListItemText>
        </MenuItem>
        <MenuItem value='api'>
          <ListItemText>API</ListItemText>
        </MenuItem>
      </MenuGroup>
      <MenuGroup title='设置' value='settings'>
        <MenuItem value='profile'>
          <ListItemText>个人资料</ListItemText>
        </MenuItem>
        <MenuItem value='billing'>
          <ListItemText>计费</ListItemText>
        </MenuItem>
      </MenuGroup>
    </MenuList>
    <p style={hintStyle}>非受控 defaultOpenKeys；多组可同时展开。</p>
  </div>
);

/**
 * 展示受控 openKeys，并在 onOpenChange 中保持只展开一组。
 */
export const MenuListAccordionOpenKeysExample = () => {
  const [openKeys, setOpenKeys] = useState<string[]>(['docs']);
  const [selectedKey, setSelectedKey] = useState('guide');

  return (
    <div style={panelStyle}>
      <MenuList
        openKeys={openKeys}
        selectedKey={selectedKey}
        onOpenChange={keys => {
          const latestKey = keys.at(-1);
          setOpenKeys(hasValue(latestKey) ? [latestKey] : []);
        }}
        onSelect={setSelectedKey}
      >
        <MenuItem value='home'>
          <ListItemText>首页</ListItemText>
        </MenuItem>
        <MenuGroup title='文档' value='docs'>
          <MenuItem value='guide'>
            <ListItemText>指南</ListItemText>
          </MenuItem>
          <MenuItem value='api'>
            <ListItemText>API</ListItemText>
          </MenuItem>
        </MenuGroup>
        <MenuGroup title='设置' value='settings'>
          <MenuItem value='profile'>
            <ListItemText>个人资料</ListItemText>
          </MenuItem>
          <MenuItem value='billing'>
            <ListItemText>计费</ListItemText>
          </MenuItem>
        </MenuGroup>
      </MenuList>
      <p style={hintStyle}>受控 openKeys；onOpenChange 裁成只保留最新一组。</p>
    </div>
  );
};

const NestedTree = () => (
  <>
    <MenuItem value='home'>
      <ListItemText>首页</ListItemText>
    </MenuItem>
    <MenuGroup title='产品' value='product'>
      <MenuItem value='overview'>
        <ListItemText>概览</ListItemText>
      </MenuItem>
      <MenuGroup title='文档' value='docs'>
        <MenuGroup title='指南' value='guides'>
          <MenuItem value='quickstart'>
            <ListItemText>快速开始</ListItemText>
          </MenuItem>
          <MenuItem value='concepts'>
            <ListItemText>核心概念</ListItemText>
          </MenuItem>
        </MenuGroup>
        <MenuItem value='api'>
          <ListItemText>API</ListItemText>
        </MenuItem>
      </MenuGroup>
      <MenuItem value='changelog'>
        <ListItemText>更新日志</ListItemText>
      </MenuItem>
    </MenuGroup>
  </>
);

/**
 * 展示多层嵌套 MenuGroup 的缩进累加与祖先 :has 高亮。
 */
export const MenuListNestedGroupsExample = () => (
  <div style={panelStyle}>
    <MenuList
      defaultOpenKeys={['product', 'docs', 'guides']}
      defaultSelectedKey='quickstart'
    >
      <NestedTree />
    </MenuList>
    <p style={hintStyle}>三层嵌套；选中深层项时祖先 trigger 会高亮，收起后仍保留。</p>
  </div>
);

const indentPanelStyle: CSSProperties = {
  ...panelStyle,
  width: 240,
};

/**
 * 对比不同 indent 写入 `--menu-group-indent` 后的每层缩进。
 */
export const MenuListIndentExample = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
    {(
      [
        { indent: undefined, label: '默认 16' },
        { indent: 8, label: 'indent={8}' },
        { indent: 28, label: 'indent={28}' },
      ] as const
    ).map(item => (
      <div key={item.label} style={indentPanelStyle}>
        <MenuList
          defaultOpenKeys={['product', 'docs', 'guides']}
          defaultSelectedKey='quickstart'
          indent={item.indent}
        >
          <NestedTree />
        </MenuList>
        <p style={hintStyle}>{item.label}</p>
      </div>
    ))}
  </div>
);
