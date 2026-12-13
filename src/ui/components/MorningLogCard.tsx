import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { Chip } from './Chip';
import { MoonDecor } from './MoonDecor';
import { OnboardingLink } from './OnboardingLink';
import { OnboardingText } from './OnboardingText';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

interface MorningLogCardProps {
  guess: string;
  target: string;
  delta: string;
  onConfirm: () => void;
  onEdit: () => void;
  onSkip: () => void;
}

export function MorningLogCard({ guess, target, delta, onConfirm, onEdit, onSkip }: MorningLogCardProps) {
  return (
    <Card style={styles.card}>
      <MoonDecor />
      <Chip label={COPY['home.log.chip']} icon={<AppIcon name="signal" size={theme.space(4)} />} />
      <OnboardingText variant="heading">{COPY['home.log.question'].replace('{guess}', guess)}</OnboardingText>
      <OnboardingText style={styles.guess}>
        {guess} <OnboardingText variant="heading" style={styles.zone}>WIB</OnboardingText>
      </OnboardingText>
      <View style={styles.targetRow}>
        <AppIcon name="clock" size={theme.space(4)} color={theme.color.textMuted} />
        <OnboardingText variant="small">{COPY['home.log.targetLine'].replace('{target}', target)}</OnboardingText>
        <Chip label={delta} />
      </View>
      <View style={styles.buttons}>
        <View style={styles.yes}>
          <PrimaryButton label={COPY['home.log.yes']} icon={<AppIcon name="check" color={theme.color.accentText} />} onPress={onConfirm} />
        </View>
        <View style={styles.edit}>
          <SecondaryButton label={COPY['home.log.edit']} icon={<AppIcon name="pencil" color={theme.color.text} />} onPress={onEdit} />
        </View>
      </View>
      <OnboardingLink small label={COPY['home.log.skip']} onPress={onSkip} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.space(4), padding: theme.space(5), overflow: 'hidden' },
  guess: { fontFamily: theme.font.semibold, fontSize: theme.font.display },
  zone: { color: theme.color.accentSoft },
  targetRow: {
    flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: theme.space(2),
    padding: theme.space(3), borderRadius: theme.radius.button, backgroundColor: theme.color.bg,
  },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
  yes: { flexGrow: 2, flexBasis: '55%' },
  edit: { flexGrow: 1, flexBasis: '30%' },
});
