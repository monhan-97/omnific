import type { Meta, StoryObj } from '@storybook/react-vite';

import { Result } from '@omnific/atelier';

import {
  ResultBasicExample,
  ResultCustomIconExample,
  ResultErrorExample,
  ResultStatusesExample,
  ResultWithBodyExample,
} from '../result/examples';

const meta: Meta<typeof Result> = {
  title: 'Components / Result',
  component: Result,
  argTypes: {
    status: {
      control: 'select',
      options: ['success', 'error', 'info', 'warning'],
    },
  },
  decorators: [
    Story => (
      <div style={{ padding: 40 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type ResultStory = StoryObj<typeof Result>;

export const Basic: ResultStory = {
  name: '基础结果',
  args: {
    status: 'info',
    subTitle: '你的操作已执行。',
    title: '操作完成',
  },
  parameters: {
    docs: {
      description: {
        story: '展示 Result 默认 info 状态与标题、副标题。',
      },
    },
  },
  render: ResultBasicExample,
};

export const ErrorRecovery: ResultStory = {
  name: '错误恢复',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: '展示路由或模块加载失败时的 error 态与操作区。',
      },
    },
  },
  render: ResultErrorExample,
};

export const Statuses: ResultStory = {
  name: '全部状态',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: '展示 success、error、info、warning 的默认图标。',
      },
    },
  },
  render: ResultStatusesExample,
};

export const CustomIcon: ResultStory = {
  name: '自定义图标',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: '传入 icon 后覆盖默认状态图标，仍保留 data-status。',
      },
    },
  },
  render: ResultCustomIconExample,
};

export const WithBody: ResultStory = {
  name: '带内容区',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'children 渲染为 body 内容区，适合补充错误明细。',
      },
    },
  },
  render: ResultWithBodyExample,
};
