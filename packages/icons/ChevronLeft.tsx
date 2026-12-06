import { createIcon } from './createIcon';
import type { IconProps } from './iconTypes';

/**
Props accepted by {@link ChevronLeft}.
*/
export type ChevronLeftProps = IconProps;

/**
Renders a left-pointing chevron.
*/
export const ChevronLeft = createIcon([['path', { d: 'm15 18-6-6 6-6' }]]);
