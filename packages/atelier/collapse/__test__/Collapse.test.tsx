// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, expectTypeOf, it } from 'vitest';

import { Collapse } from '../Collapse';
import { collapsePrefixCls } from '../constants';
import type { CollapseProps } from '../types';

afterEach(cleanup);

describe('Collapse', () => {
  it('renders children when open', () => {
    const { container } = render(<Collapse in>content</Collapse>);

    expect(screen.getByText('content')).toBeInTheDocument();
    expect(container.querySelector(`.${collapsePrefixCls}`)).toHaveStyle({
      height: 'auto',
      overflow: 'visible',
    });
  });

  it('stays mounted when closed without unmountOnExit', () => {
    const { container } = render(<Collapse in={false}>content</Collapse>);

    expect(container.querySelector(`.${collapsePrefixCls}`)).toBeInTheDocument();
    expect(container.querySelector(`.${collapsePrefixCls}`)).toHaveStyle({
      height: '0px',
      overflow: 'hidden',
      visibility: 'hidden',
    });
  });

  it('does not mount when closed with unmountOnExit', () => {
    const { container } = render(
      <Collapse in={false} unmountOnExit>
        content
      </Collapse>,
    );

    expect(container.querySelector(`.${collapsePrefixCls}`)).toBeNull();
  });

  it('uses width when orientation is horizontal', () => {
    const { container } = render(
      <Collapse collapsedSize={24} in={false} orientation='horizontal'>
        content
      </Collapse>,
    );

    expect(container.querySelector(`.${collapsePrefixCls}`)).toHaveStyle({
      display: 'inline-block',
      width: '24px',
      overflow: 'hidden',
    });
  });

  it('uses fit-content width when horizontal and open', () => {
    const { container } = render(
      <Collapse in orientation='horizontal'>
        content
      </Collapse>,
    );

    expect(container.querySelector(`.${collapsePrefixCls}`)).toHaveStyle({
      display: 'inline-block',
      width: 'fit-content',
      overflow: 'visible',
    });
  });

  it('accepts TransitionOptions on the public props type', () => {
    expectTypeOf<CollapseProps>().toMatchTypeOf<{
      appear?: boolean;
      collapsedSize?: number;
      in?: boolean;
      orientation?: 'horizontal' | 'vertical';
      unmountOnExit?: boolean;
    }>();
  });
});
