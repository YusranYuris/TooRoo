import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import type { useAdaptation } from '../../hooks/useAdaptation';
import { theme } from '../theme';
import { AdaptationExplainer } from './AdaptationExplainer';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { ChoiceOption } from './ChoiceOption';
import { Chip } from './Chip';
import { OnboardingText } from './OnboardingText';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

type Adaptation = ReturnType<typeof useAdaptation>;

export function AdaptationContent({ content, answered, options, accept, reject, acknowledge, diagnose }: Adaptation) {
  if (!content) return null;
  const { kind, from, to, chip, reason, done } = content;
  const diagnostic = kind === 'diagnostic';

  if (diagnostic && answered) {
    return <OnboardingText accessibilityLiveRegion="polite" style={styles.center}>{done}</OnboardingText>;
  }

  return (
    <>
      <OnboardingText variant="accent" style={styles.center}>{COPY['adapt.chip']}</OnboardingText>
      <Card style={styles.card}>
        {!diagnostic && (
          <View style={styles.times}>
            <View style={styles.time}>
              <OnboardingText variant="small">{COPY['adapt.current']}</OnboardingText>
              <OnboardingText variant="title" style={to && styles.old}>{from}</OnboardingText>
            </View>
            {to && (
              <View style={[styles.time, styles.proposed]}>
                <OnboardingText variant="accent">{COPY['adapt.proposed']}</OnboardingText>
                <OnboardingText variant="title" style={styles.next}>{to}</OnboardingText>
              </View>
            )}
          </View>
        )}
        <Chip label={chip} warm />
        <OnboardingText variant="muted">{reason}</OnboardingText>
      </Card>
      {diagnostic && (
        <View style={styles.options}>
          <OnboardingText variant="heading">{COPY['adapt.diagnosticQuestion']}</OnboardingText>
          {options.map(({ id, label }) => <ChoiceOption key={id} title={label} onPress={() => diagnose(id)} />)}
        </View>
      )}
      <View style={styles.principle}>
        <AppIcon name="leaf" />
        <View style={styles.flex}>
          <OnboardingText variant="small" style={styles.principleTitle}>{COPY['adapt.principleTitle']}</OnboardingText>
          <OnboardingText variant="small">{COPY['adapt.principleBody']}</OnboardingText>
        </View>
      </View>
      <AdaptationExplainer />
      {to && (
        <>
          <PrimaryButton label={content.accept} icon={<AppIcon name="check" color={theme.color.accentText} />} onPress={accept} />
          <SecondaryButton label={content.reject} onPress={reject} />
        </>
      )}
      {kind === 'hold' && <PrimaryButton label={content.acknowledge} onPress={acknowledge} />}
    </>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  card: { gap: theme.space(3), backgroundColor: theme.color.bg },
  times: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: theme.space(3) },
  time: { gap: theme.space(1) },
  proposed: { alignItems: 'flex-end' },
  old: { color: theme.color.textMuted, textDecorationLine: 'line-through' },
  next: { color: theme.color.accentSoft, fontSize: theme.font.display },
  options: { gap: theme.space(2) },
  principle: { flexDirection: 'row', gap: theme.space(2), padding: theme.space(3), borderRadius: theme.radius.button, backgroundColor: theme.color.bg },
  principleTitle: { color: theme.color.text },
  flex: { flex: 1 },
});
