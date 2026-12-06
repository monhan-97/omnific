// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';

import { cleanup, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, expectTypeOf, it } from 'vitest';

import { resultPrefixCls } from '../constants';
import { Result } from '../Result';
import type { ResultProps, ResultStatus } from '../types';

afterEach(cleanup);

describe('Result', () => {
  it('renders the default info status with title and data attribute', () => {
    const { container } = render(<Result title='已完成' />);

    const root = container.firstElementChild;

    expect(root).toHaveClass(resultPrefixCls);
    expect(root).toHaveAttribute('data-status', 'info');
    expect(screen.getByText('已完成')).toHaveClass(`${resultPrefixCls}-title`);
    expect(container.querySelector(`.${resultPrefixCls}-icon svg`)).toBeInTheDocument();
  });

  it.each([
    ['success', true],
    ['error', true],
    ['info', true],
    ['warning', true],
  ] as const)('renders the default %s status icon', (status, expectsSvg) => {
    const { container } = render(<Result status={status} title={status} />);

    expect(container.firstElementChild).toHaveAttribute('data-status', status);
    expect(Boolean(container.querySelector(`.${resultPrefixCls}-icon svg`))).toBe(expectsSvg);
  });

  it('allows a custom icon to replace the default icon', () => {
    const { container } = render(
      <Result icon={<span data-testid='custom-icon'>!</span>} status='error' title='失败' />,
    );

    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    expect(container.querySelector(`.${resultPrefixCls}-icon svg`)).not.toBeInTheDocument();
    expect(container.firstElementChild).toHaveAttribute('data-status', 'error');
  });

  it('renders optional subtitle, body, and extra only when provided', () => {
    const { rerender } = render(<Result title='仅标题' />);

    expect(screen.queryByText('说明')).toBeNull();
    expect(screen.queryByText('详情')).toBeNull();
    expect(screen.queryByRole('button', { name: '重试' })).toBeNull();

    rerender(
      <Result
        extra={<button type='button'>重试</button>}
        status='error'
        subTitle='说明'
        title='失败'
      >
        详情
      </Result>,
    );

    expect(screen.getByText('说明')).toHaveClass(`${resultPrefixCls}-subtitle`);
    expect(screen.getByText('详情')).toHaveClass(`${resultPrefixCls}-body`);
    expect(screen.getByRole('button', { name: '重试' }).parentElement).toHaveClass(
      `${resultPrefixCls}-extra`,
    );
  });

  it('forwards className, style, and ref to the root element', () => {
    const ref = createRef<HTMLDivElement>();

    render(<Result className='custom-result' ref={ref} style={{ marginTop: 12 }} title='转发' />);

    expect(ref.current).toHaveClass(resultPrefixCls, 'custom-result');
    expect(ref.current).toHaveStyle({ marginTop: '12px' });
  });

  it('keeps ResultProps aligned with the public API', () => {
    expectTypeOf<ResultProps['status']>().toEqualTypeOf<ResultStatus | undefined>();
    expectTypeOf<ResultStatus>().toEqualTypeOf<'success' | 'error' | 'info' | 'warning'>();
  });
});
