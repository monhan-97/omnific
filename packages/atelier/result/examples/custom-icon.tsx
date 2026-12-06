import { Result } from '@omnific/atelier';

/**
 * 展示自定义 icon 覆盖默认状态图标。
 */
export const ResultCustomIconExample = () => (
  <Result
    icon={
      <span aria-hidden='true' style={{ fontSize: 48 }}>
        ★
      </span>
    }
    status='success'
    subTitle='自定义图标仍保留 data-status。'
    title='操作完成'
  />
);
