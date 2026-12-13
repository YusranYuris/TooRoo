import { StyleSheet, Text, type TextProps } from 'react-native';

import { theme } from '../theme';

export function SectionLabel({ style, ...props }: TextProps) {
  return <Text {...props} accessibilityRole="header" style={[styles.label, style]} />;
}

const styles = StyleSheet.create({
  label: {
    color: theme.color.textMuted,
    fontFamily: theme.font.medium,
    letterSpacing: 0.6,
    fontSize: theme.font.small,
    textTransform: 'uppercase',
  },
});
