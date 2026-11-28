import { useState } from 'react';

import { Box, Button, Collapse } from '@omnific/atelier';

/**
 * 展示 Collapse 的基础垂直折叠。
 */
export const CollapseBasicExample = () => {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <Button onClick={() => setOpen(current => !current)} variant='outlined'>
        {open ? '收起' : '展开'}
      </Button>
      <Collapse in={open}>
        <Box bg='bg-muted' border p='4' radius='sm' shadow='sm'>
          垂直方向折叠内容。收起时高度过渡到 0。
        </Box>
      </Collapse>
    </div>
  );
};
