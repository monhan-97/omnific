import { useState } from 'react';

import { Box, Button, Collapse } from '@omnific/atelier';

/**
 * 展示 Collapse 的水平折叠。
 */
export const CollapseHorizontalExample = () => {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
      <Button onClick={() => setOpen(current => !current)} variant='outlined'>
        {open ? '收起' : '展开'}
      </Button>
      <Collapse in={open} orientation='horizontal'>
        <Box bg='bg-muted' border p='4' radius='sm' shadow='sm' style={{ whiteSpace: 'nowrap' }}>
          水平方向折叠内容
        </Box>
      </Collapse>
    </div>
  );
};
