import { describe, expect, it } from 'vitest';

import { mergeCssVars } from '../merge-css-vars';

describe('mergeCssVars', () => {
  it('merges style and writes number vars as px', () => {
    expect(
      mergeCssVars({ color: 'red' }, { '--menu-group-indent': 24, '--gap': '1rem' }),
    ).toEqual({
      color: 'red',
      '--menu-group-indent': '24px',
      '--gap': '1rem',
    });
  });

  it('skips nil vars and keeps base style', () => {
    expect(mergeCssVars({ color: 'red' }, { '--menu-group-indent': undefined })).toEqual({
      color: 'red',
    });
  });
});
