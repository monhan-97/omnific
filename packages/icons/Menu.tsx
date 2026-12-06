import { createIcon } from './createIcon';
import type { IconProps } from './iconTypes';

/**
Props accepted by {@link Menu}.
*/
export type MenuProps = IconProps;

/**
Renders a hamburger menu used for menu-structure navigation.
*/
export const Menu = createIcon([
  ['path', { d: 'M4 5h16' }],
  ['path', { d: 'M4 12h16' }],
  ['path', { d: 'M4 19h16' }],
]);
