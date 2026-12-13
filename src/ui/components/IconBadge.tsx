import { StyleSheet, View, type ColorValue } from 'react-native';

import { theme } from '../theme';
import { AppIcon, type IconName } from './AppIcon';

interface IconBadgeProps {
  name: IconName;
  color?: ColorValue;
  square?: boolean;
  filled?: boolean;
}

export function IconBadge({ name, color, square = false, filled = false }: IconBadgeProps) {
  return (
    <View style={[styles.badge, square && styles.square]}>
      <AppIcon name={name} color={color} filled={filled} />
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: theme.space(10), height: theme.space(10), alignItems: 'center', justifyContent: 'center',
    borderRadius: theme.radius.chip, backgroundColor: theme.color.surfaceAlt,
  },
  square: { borderRadius: theme.space(3) },
});
