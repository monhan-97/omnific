import { type FunctionComponent, isValidElement } from 'react';
import { describe, expect, it } from 'vitest';

import { CircleUser } from '../CircleUser';
import { ChevronLeft } from '../ChevronLeft';
import { ChevronRight } from '../ChevronRight';
import { History } from '../History';
import { LayoutDashboard } from '../LayoutDashboard';
import { LogIn } from '../LogIn';
import { Menu } from '../Menu';
import { ScrollText } from '../ScrollText';
import { Settings } from '../Settings';
import { UserCog } from '../UserCog';
import { Users } from '../Users';
import type { IconProps } from '../iconTypes';

/**
 * 读取图标组件渲染出的图稿节点，便于对照上游 Lucide 几何。
 */
function readArtwork(Icon: FunctionComponent<IconProps>) {
  const element = Icon({});

  if (!isValidElement<{ children: unknown[][] }>(element)) {
    throw new TypeError('Expected icon to return a React element.');
  }

  return element.props.children[0];
}

describe('sidebar navigation icons', () => {
  it('renders audited Lucide artwork for sidebar icons', () => {
    expect(readArtwork(ChevronLeft as FunctionComponent<IconProps>)).toMatchObject([
      { type: 'path', props: { d: 'm15 18-6-6 6-6' } },
    ]);

    expect(readArtwork(ChevronRight as FunctionComponent<IconProps>)).toMatchObject([
      { type: 'path', props: { d: 'm9 18 6-6-6-6' } },
    ]);

    expect(readArtwork(LayoutDashboard as FunctionComponent<IconProps>)).toMatchObject([
      { type: 'rect', props: { width: '7', height: '9', x: '3', y: '3', rx: '1' } },
      { type: 'rect', props: { width: '7', height: '5', x: '14', y: '3', rx: '1' } },
      { type: 'rect', props: { width: '7', height: '9', x: '14', y: '12', rx: '1' } },
      { type: 'rect', props: { width: '7', height: '5', x: '3', y: '16', rx: '1' } },
    ]);

    expect(readArtwork(Users as FunctionComponent<IconProps>)).toMatchObject([
      { type: 'path', props: { d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' } },
      { type: 'path', props: { d: 'M16 3.128a4 4 0 0 1 0 7.744' } },
      { type: 'path', props: { d: 'M22 21v-2a4 4 0 0 0-3-3.87' } },
      { type: 'circle', props: { cx: '9', cy: '7', r: '4' } },
    ]);

    expect(readArtwork(UserCog as FunctionComponent<IconProps>)).toMatchObject([
      { type: 'path', props: { d: 'M10 15H6a4 4 0 0 0-4 4v2' } },
      { type: 'path', props: { d: 'm14.305 16.53.923-.382' } },
      { type: 'path', props: { d: 'm15.228 13.852-.923-.383' } },
      { type: 'path', props: { d: 'm16.852 12.228-.383-.923' } },
      { type: 'path', props: { d: 'm16.852 17.772-.383.924' } },
      { type: 'path', props: { d: 'm19.148 12.228.383-.923' } },
      { type: 'path', props: { d: 'm19.53 18.696-.382-.924' } },
      { type: 'path', props: { d: 'm20.772 13.852.924-.383' } },
      { type: 'path', props: { d: 'm20.772 16.148.924.383' } },
      { type: 'circle', props: { cx: '18', cy: '15', r: '3' } },
      { type: 'circle', props: { cx: '9', cy: '7', r: '4' } },
    ]);

    expect(readArtwork(Menu as FunctionComponent<IconProps>)).toMatchObject([
      { type: 'path', props: { d: 'M4 5h16' } },
      { type: 'path', props: { d: 'M4 12h16' } },
      { type: 'path', props: { d: 'M4 19h16' } },
    ]);

    expect(readArtwork(ScrollText as FunctionComponent<IconProps>)).toMatchObject([
      { type: 'path', props: { d: 'M15 12h-5' } },
      { type: 'path', props: { d: 'M15 8h-5' } },
      { type: 'path', props: { d: 'M19 17V5a2 2 0 0 0-2-2H4' } },
      {
        type: 'path',
        props: {
          d: 'M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3',
        },
      },
    ]);

    expect(readArtwork(LogIn as FunctionComponent<IconProps>)).toMatchObject([
      { type: 'path', props: { d: 'm10 17 5-5-5-5' } },
      { type: 'path', props: { d: 'M15 12H3' } },
      { type: 'path', props: { d: 'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4' } },
    ]);

    expect(readArtwork(History as FunctionComponent<IconProps>)).toMatchObject([
      { type: 'path', props: { d: 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8' } },
      { type: 'path', props: { d: 'M3 3v5h5' } },
      { type: 'path', props: { d: 'M12 7v5l4 2' } },
    ]);

    expect(readArtwork(CircleUser as FunctionComponent<IconProps>)).toMatchObject([
      { type: 'circle', props: { cx: '12', cy: '12', r: '10' } },
      { type: 'circle', props: { cx: '12', cy: '10', r: '3' } },
      { type: 'path', props: { d: 'M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662' } },
    ]);

    expect(readArtwork(Settings as FunctionComponent<IconProps>)).toMatchObject([
      {
        type: 'path',
        props: {
          d: 'M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915',
        },
      },
      { type: 'circle', props: { cx: '12', cy: '12', r: '3' } },
    ]);
  });
});
