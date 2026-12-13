import { StyleSheet, View } from 'react-native';

import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingText } from './OnboardingText';

interface TipRowProps {
  icon: 'lamp' | 'leaf';
  title: string;
  sub: string;
}

export function TipRow({ icon, title, sub }: TipRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.badge}><AppIcon name={icon} /></View>
      <View style={styles.text}>
        <OnboardingText>{title}</OnboardingText>
        <OnboardingText variant="small">{sub}</OnboardingText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.space(3) },
  badge: {
    width: theme.space(10), height: theme.space(10), borderRadius: theme.radius.chip,
    backgroundColor: theme.color.surfaceAlt, alignItems: 'center', justifyContent: 'center',
  },
  text: { flex: 1 },
});
