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
  profile: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z',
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
