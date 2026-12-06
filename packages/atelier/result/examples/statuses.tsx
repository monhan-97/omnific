import { Result } from '@omnific/atelier';

const statuses = ['success', 'error', 'info', 'warning'] as const;

/**
 * 展示全部 status 的默认图标表现。
 */
export const ResultStatusesExample = () => (
  <div style={{ display: 'grid', gap: 48 }}>
    {statuses.map(status => (
      <Result key={status} status={status} subTitle={`${status} 状态说明`} title={status} />
    ))}
  </div>
);
