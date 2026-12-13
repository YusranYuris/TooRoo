import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { Chip } from './Chip';
import { OnboardingText } from './OnboardingText';

export function ProfileHeaderCard({ summary }: { summary: string }) {
  return (
    <Card style={styles.card}>
      <View style={styles.avatar}><AppIcon name="profile" size={theme.space(7)} /></View>
      <View style={styles.text}>
        <OnboardingText variant="heading">{COPY['prof.header.title']}</OnboardingText>
        <Chip warm label={COPY['prof.header.chip']} />
        <OnboardingText variant="small">{summary}</OnboardingText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: theme.space(4) },
  avatar: {
    width: theme.space(14), height: theme.space(14), alignItems: 'center', justifyContent: 'center',
    borderRadius: theme.radius.chip, backgroundColor: theme.color.surfaceAlt,
  },
  text: { flex: 1, gap: theme.space(2) },
});
