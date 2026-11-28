import { isNil, isNumber } from '@omnific/utils';
import type { CSSProperties } from 'react';

/**
 * CSS 自定义属性名。
 */
export type CssVarName = `--${string}`;

/**
 * CSS 自定义属性值；`nil` 会被跳过，`number` 按 `px` 写入。
 */
export type CssVarValue = number | string | null | undefined;

/**
 * 合并 `style` 与 CSS 自定义属性。
 *
 * @param style - 已有 inline style
 * @param vars - 以 `--*` 为键的变量表；`nil` 跳过，数字写成 `px`
 */
export const mergeCssVars = (
  style: CSSProperties | undefined,
  vars: Partial<Record<CssVarName, CssVarValue>>,
): CSSProperties => {
  const next: CSSProperties = { ...style };

  const bag: Partial<Record<string, CssVarValue>> = vars;

  for (const name in vars) {
    const value = bag[name];

    if (isNil(value)) continue;

    Object.assign(next, {
      [name]: isNumber(value) ? `${value}px` : value,
    });
  }

  return next;
};
