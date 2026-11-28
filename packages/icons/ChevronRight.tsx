import { createIcon } from './createIcon';
import type { IconProps } from './iconTypes';

/**
Props accepted by {@link ChevronRight}.
*/
export type ChevronRightProps = IconProps;

/**
Renders a rightward chevron used for nested menu and expand controls.
*/
export const ChevronRight = createIcon([['path', { d: 'm9 18 6-6-6-6' }]]);
