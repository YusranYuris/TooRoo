import Svg, { Path } from 'react-native-svg';
import { View, type ColorValue } from 'react-native';
import { theme } from '../theme';

const PATHS = {
  home: 'M20.9 14.1A9 9 0 0 1 9.9 3.1 9 9 0 1 0 20.9 14.1Z',
  log: 'M4 6h16v14H4z M8 3v6 M16 3v6 M4 10h16',
  insight: 'M3 17l5-5 4 3 8-8 M16 7h4v4',
  profile: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z',
} as const;

interface AppIconProps {
  name: keyof typeof PATHS;
  color?: ColorValue;
  size?: number;
}

export function AppIcon({ name, color = theme.color.accentSoft, size = theme.space(5) }: AppIconProps) {
  return (
    <View aria-hidden importantForAccessibility="no-hide-descendants">
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d={PATHS[name]} fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}
