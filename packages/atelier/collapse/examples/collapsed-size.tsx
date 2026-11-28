import { useState } from 'react';

import { Box, Button, Collapse } from '@omnific/atelier';

/**
 * 展示折叠后保留部分尺寸。
 */
export const CollapseCollapsedSizeExample = () => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <Button onClick={() => setOpen(current => !current)} variant='outlined'>
        {open ? '收起' : '展开'}
      </Button>
      <Collapse collapsedSize={48} in={open}>
        <Box bg='bg-muted' border p='4' radius='sm' shadow='sm'>
          <div>第一行始终可见（collapsedSize=48）</div>
          <div style={{ marginTop: 12 }}>展开后显示更多内容。</div>
          <div style={{ marginTop: 12 }}>适合预览摘要再展开详情。</div>
        </Box>
      </Collapse>
    </div>
  );
};
