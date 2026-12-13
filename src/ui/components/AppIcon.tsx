import Svg, { Path } from 'react-native-svg';
import { View, type ColorValue } from 'react-native';
import { theme } from '../theme';

const PATHS = {
  back: 'M19 12H5m7 7-7-7 7-7',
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

interface AppIconProps {
  name: keyof typeof PATHS;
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
