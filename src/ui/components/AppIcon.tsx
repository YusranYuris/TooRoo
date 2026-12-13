import Svg, { Path } from 'react-native-svg';
import { View, type ColorValue } from 'react-native';
import { theme } from '../theme';

const PATHS = {
  back: 'M19 12H5m7 7-7-7 7-7',
  arrow: 'M5 12h14m-7-7 7 7-7 7',
  close: 'M6 6l12 12 M18 6 6 18',
  history: 'M3 12a9 9 0 1 0 3-6.7L3 8 M3 3v5h5 M12 7v5l4 2',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  hourglass: 'M6 2h12 M6 22h12 M7 2v4l5 6-5 6v4 M17 2v4l-5 6 5 6v4',
  sparkle: 'M11 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z M19 3v4 M17 5h4',
  tune: 'M4 7h9 M17 7h3 M4 12h3 M11 12h9 M4 17h11 M19 17h1 M15 5v4 M9 10v4 M17 15v4',
  micOff: 'M9 9v3a3 3 0 0 0 5 2 M15 10V5a3 3 0 0 0-6-1 M5 11a7 7 0 0 0 11 5.7 M19 11v1 M12 18v4 M3 3l18 18',
  pinOff: 'M19 10c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 14 0Z M9 10h6 M3 3l18 18',
  eyeOff: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z M9.5 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0 M3 3l18 18',
  medical: 'M4 8h16v12H4z M9 8V4h6v4 M12 11v6 M9 14h6',
  signal: 'M8.5 8.5a5 5 0 0 0 0 7 M15.5 8.5a5 5 0 0 1 0 7 M5.6 5.6a9 9 0 0 0 0 12.8 M18.4 5.6a9 9 0 0 1 0 12.8 M12 12v.1',
  touch: 'M9 12V5a2 2 0 0 1 4 0v6l5 1a2 2 0 0 1 2 2l-1 7h-8l-5-6a2 2 0 0 1 3-2z',
  neutral: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M8 15h8 M9 9v.1 M15 9v.1',
  pie: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M12 2v10h10 M12 12l-7 7',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12c1 2 3 2 4 0',
  check: 'm5 12 4 4L19 6',
  chevron: 'm9 6 6 6-6 6',
  flag: 'M5 22V3m0 1c5-4 10 4 15 0v11c-5 4-10-4-15 0',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10v.1',
  lock: 'M5 10h14v11H5z m3 0V7a4 4 0 0 1 8 0v3m-4 4v3',
  shield: 'M12 2 4 5v6c0 6 4 9 8 11 4-2 8-5 8-11V5z m-4 9 3 3 5-5',
  home: 'M20.9 14.1A9 9 0 0 1 9.9 3.1 9 9 0 1 0 20.9 14.1Z',
  alarm: 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z M9 11h6l-6 5h6 M5 3 2 6 M19 3l3 3',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M12 6v6l4 2',
  lamp: 'M8 3h8l3 9H5z M12 12v8 M8 21h8',
  leaf: 'M5 19C4 9 10 4 20 4c0 10-5 16-15 15Zm0 0 9-9',
  log: 'M4 6h16v14H4z M8 3v6 M16 3v6 M4 10h16',
  insight: 'M3 17l5-5 4 3 8-8 M16 7h4v4',
  phone: 'M7 2h10v20H7z M11 18h2',
  laptop: 'M5 5h14v11H5z M2 20h20',
  play: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M10 8l6 4-6 4z',
  chat: 'M4 4h16v13H9l-5 4z',
  game: 'M7 7h10a5 5 0 0 1 5 5v2a3 3 0 0 1-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 0 1 2 14v-2a5 5 0 0 1 5-5Z M7 9v4 M5 11h4 M16 11h.1',
  note: 'M4 6h12 M4 11h8 M4 16h5 M14 19l1-3 5-5 2 2-5 5z',
  pencil: 'M4 20l1-4L16 5l3 3L8 19z',
  sunrise: 'M7 17a5 5 0 0 1 10 0 M3 17h18 M5 21h14 M12 4v4 M5 9l2 2 M19 9l-2 2',
  profile: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z',
  share: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M8.6 10.5l6.8-4 M8.6 13.5l6.8 4',
  bulb: 'M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z',
  trend: 'M3 7l6 6 4-4 8 8 M15 17h6v-6',
  download: 'M12 3v12 m-5-5 5 5 5-5 M5 21h14',
  trash: 'M4 7h16 M9 7V4h6v3 M6 7l1 14h10l1-14 M10 11v6 M14 11v6',
} as const;

export type IconName = keyof typeof PATHS;

interface AppIconProps {
  name: IconName;
  color?: ColorValue;
  size?: number;
  filled?: boolean;
}

export function AppIcon({ name, color = theme.color.accentSoft, size = theme.space(5), filled = false }: AppIconProps) {
  return (
    <View aria-hidden importantForAccessibility="no-hide-descendants">
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d={PATHS[name]} fill={filled ? color : 'none'} stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}
