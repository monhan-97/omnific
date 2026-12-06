import { Button, Result } from '@omnific/atelier';

/**
 * 展示带 body 内容区的复杂错误反馈。
 */
export const ResultWithBodyExample = () => (
  <Result
    extra={
      <Button color='primary' type='button' variant='solid'>
        返回控制台
      </Button>
    }
    status='error'
    subTitle='请检查并修改以下信息后重新提交。'
    title='提交失败'
  >
    <ul style={{ margin: 0, paddingLeft: 20 }}>
      <li>账户已被冻结</li>
      <li>当前账号尚未完成实名认证</li>
    </ul>
  </Result>
);
