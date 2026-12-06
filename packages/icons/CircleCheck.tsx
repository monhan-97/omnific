import { createIcon } from './createIcon';
import type { IconProps } from './iconTypes';

/**
Props accepted by {@link CircleCheck}.
*/
export type CircleCheckProps = IconProps;

/**
Renders a circled check used for success and confirmation states.
*/
export const CircleCheck = createIcon([
  ['circle', { cx: '12', cy: '12', r: '10' }],
  ['path', { d: 'm16 9-5.5 5.5L8 12' }],
]);
