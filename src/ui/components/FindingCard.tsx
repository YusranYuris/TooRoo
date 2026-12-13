import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import { INSIGHT_COPY } from '../../content/insight';
import type { useReflection } from '../../hooks/useReflection';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { Chip } from './Chip';
import { IconBadge } from './IconBadge';
import { OnboardingText } from './OnboardingText';

type Finding = NonNullable<NonNullable<ReturnType<typeof useReflection>>['finding']>;

export function FindingCard({ second, trigger, headline, detail, answer, onAnswer }: Finding & { onAnswer: (matches: boolean) => void }) {
  // Nama pemicu di kalimat temuan pertama diberi warna.
  const [before, after] = headline.split('{trigger}');

  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <IconBadge name="home" square />
        <OnboardingText variant="small" style={styles.flex}>{COPY['ref.findingLabel']}</OnboardingText>
        <Chip label={INSIGHT_COPY.dataLog} />
      </View>
      <View style={styles.box}>
        <OnboardingText variant="heading">
          {before}
          {!second && <OnboardingText variant="heading" style={styles.warm}>{trigger}</OnboardingText>}
          {after}
        </OnboardingText>
        {detail && <OnboardingText variant="small">{detail}</OnboardingText>}
      </View>
      <OnboardingText variant="small">{COPY['ref.ask']}</OnboardingText>
      <View style={styles.actions}>
        <Chip tile label={COPY['ref.yes']} icon={<AppIcon name="check" size={theme.space(4)} />} selected={answer === 'yes'} onPress={() => onAnswer(true)} />
        <Chip tile label={COPY['ref.no']} icon={<AppIcon name="neutral" size={theme.space(4)} color={theme.color.text} />} selected={answer === 'no'} onPress={() => onAnswer(false)} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.space(3) },
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
  flex: { flex: 1 },
  box: { gap: theme.space(2), padding: theme.space(3), borderRadius: theme.radius.button, backgroundColor: theme.color.bg },
  warm: { color: theme.color.accentSoft },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
});
