import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingLink } from './OnboardingLink';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

interface NightActionsProps {
  onReady: () => void;
  onDefer: () => void;
  onSkip: () => void;
}

export function NightActions({ onReady, onDefer, onSkip }: NightActionsProps) {
  return (
    <View style={styles.actions}>
      <PrimaryButton pill large label={COPY['home.ready']} icon={<AppIcon name="home" color={theme.color.accentText} filled />} onPress={onReady} />
      <SecondaryButton pill label={COPY['home.later']} icon={<AppIcon name="alarm" color={theme.color.text} />} onPress={onDefer} />
      <OnboardingLink small label={COPY['home.skip']} onPress={onSkip} />
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { gap: theme.space(3) },
});
