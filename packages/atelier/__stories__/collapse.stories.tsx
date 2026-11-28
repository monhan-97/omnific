import type { Meta, StoryObj } from '@storybook/react-vite';

import { Collapse } from '@omnific/atelier';

import {
  CollapseBasicExample,
  CollapseCollapsedSizeExample,
  CollapseHorizontalExample,
  CollapseUnmountExample,
} from '../collapse/examples';

const meta: Meta<typeof Collapse> = {
  title: 'Components / Collapse',
  component: Collapse,
  decorators: [
    Story => (
      <div style={{ padding: 40 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type CollapseStory = StoryObj<typeof Collapse>;

export const Basic: CollapseStory = {
  name: '基础折叠',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: '默认垂直方向，在 0 与内容高度之间过渡。',
      },
    },
  },
  render: CollapseBasicExample,
};

export const Horizontal: CollapseStory = {
  name: '水平折叠',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'orientation 为 horizontal 时按宽度折叠。',
      },
    },
  },
  render: CollapseHorizontalExample,
};

export const CollapsedSize: CollapseStory = {
  name: '保留折叠尺寸',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'collapsedSize 可在收起后保留部分可见区域。',
      },
    },
  },
  render: CollapseCollapsedSizeExample,
};

export const Unmount: CollapseStory = {
  name: '退出后卸载',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'unmountOnExit 会在退场动画结束后卸载子树。',
      },
    },
  },
  render: CollapseUnmountExample,
};
