import { StyleSheet, View, type ViewProps } from 'react-native';
import { theme } from '../theme';

export function Card({ style, ...props }: ViewProps) {
  return <View {...props} style={[styles.card, style]} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.color.surface,
    borderRadius: theme.radius.card,
    gap: theme.space(2),
    padding: theme.space(4),
  },
});
