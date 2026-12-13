import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Chip } from './Chip';
import { OnboardingText } from './OnboardingText';

interface HomeHeaderProps {
  dateLabel: string;
  nightMode: boolean;
  target: string;
  subtitle: string;
}

export function HomeHeader({ dateLabel, nightMode, target, subtitle }: HomeHeaderProps) {
  const [before, after] = COPY['home.title'].split('{target}');
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.date}>
          <AppIcon name="home" size={theme.space(4)} filled />
          <OnboardingText variant="accent">{dateLabel}</OnboardingText>
        </View>
        {nightMode && <Chip label={COPY['home.chip.night']} dot />}
      </View>
      <OnboardingText variant="title" accessibilityRole="header">
        {before}
        <OnboardingText variant="title" style={styles.target}>{target}</OnboardingText>
        {after}
      </OnboardingText>
      <OnboardingText variant="small">{subtitle}</OnboardingText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: theme.space(2) },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: theme.space(2) },
  date: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
  target: { color: theme.color.accentSoft },
});
