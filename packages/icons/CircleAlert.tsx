import { createIcon } from './createIcon';
import type { IconProps } from './iconTypes';

/**
Props accepted by {@link CircleAlert}.
*/
export type CircleAlertProps = IconProps;

/**
Renders a circled exclamation mark used for warning states.
*/
export const CircleAlert = createIcon([
  ['circle', { cx: '12', cy: '12', r: '10' }],
  ['path', { d: 'M12 8v4' }],
  ['path', { d: 'M12 16h.01' }],
]);
