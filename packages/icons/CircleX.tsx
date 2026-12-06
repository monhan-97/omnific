import { createIcon } from './createIcon';
import type { IconProps } from './iconTypes';

/**
Props accepted by {@link CircleX}.
*/
export type CircleXProps = IconProps;

/**
Renders a circled X used for error and destructive states.
*/
export const CircleX = createIcon([
  ['circle', { cx: '12', cy: '12', r: '10' }],
  ['path', { d: 'm15 9-6 6' }],
  ['path', { d: 'm9 9 6 6' }],
]);
