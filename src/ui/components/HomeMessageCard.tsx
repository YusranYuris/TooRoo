import { StyleSheet } from 'react-native';

import { theme } from '../theme';
import { Card } from './Card';
import { OnboardingText } from './OnboardingText';
import { SecondaryButton } from './SecondaryButton';

interface HomeMessageCardProps {
  message: string;
  note?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function HomeMessageCard({ message, note, actionLabel, onAction }: HomeMessageCardProps) {
  return (
    <Card style={styles.card}>
      <OnboardingText>{message}</OnboardingText>
      {note && <OnboardingText variant="small">{note}</OnboardingText>}
      {actionLabel && onAction && <SecondaryButton label={actionLabel} onPress={onAction} />}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.space(3), padding: theme.space(5) },
});
