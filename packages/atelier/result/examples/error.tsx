import { Button, Result } from '@omnific/atelier';

/**
 * 展示错误态与操作区组合。
 */
export const ResultErrorExample = () => (
  <Result
    extra={
      <>
        <Button color='primary' type='button' variant='solid'>
          重新加载
        </Button>
        <Button type='button'>返回工作台</Button>
      </>
    }
    status='error'
    subTitle='网络波动或资源更新可能导致中断。请重试，或先返回工作台。'
    title='页面暂时无法加载'
  />
);
