import { useState } from 'react';

import { Box, Button, Collapse } from '@omnific/atelier';

/**
 * 展示退出动画结束后卸载子树。
 */
export const CollapseUnmountExample = () => {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <Button onClick={() => setOpen(current => !current)} variant='outlined'>
        {open ? '收起并卸载' : '挂载并展开'}
      </Button>
      <Collapse in={open} unmountOnExit>
        <Box bg='bg-muted' border p='4' radius='sm' shadow='sm'>
          关闭后会在退场动画结束时从 DOM 卸载。
        </Box>
      </Collapse>
    </div>
  );
};
