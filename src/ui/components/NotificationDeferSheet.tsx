import { StyleSheet, View } from 'react-native';

import { RULES } from '../../config/rules';
import { COPY } from '../../content/copy';
import { useNotificationDeferSheet } from '../../hooks/useNotificationDeferSheet';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { BottomSheet } from './BottomSheet';
import { DeferOption } from './DeferOption';
import { OnboardingText } from './OnboardingText';

export function NotificationDeferSheet() {
  const { opened, canNudge, nudgeEnabled, apply, close, displayUntil } = useNotificationDeferSheet();

  return (
    <BottomSheet
      visible={opened}
      title={COPY['defer.title']}
      leading
      eyebrow={(
        <View style={styles.eyebrow}>
          <AppIcon name="hourglass" size={theme.space(4)} />
          <OnboardingText variant="accent">{COPY['defer.chip']}</OnboardingText>
        </View>
      )}
      onClose={close}
    >
      <OnboardingText variant="muted">{COPY['defer.body']}</OnboardingText>
      <View style={styles.options}>
        {RULES.SNOOZE_OPTIONS_MIN.map((minutes) => {
          const label = COPY['defer.option'].replace('{n}', String(minutes));
          const detail = COPY['defer.until'].replace('{time}', displayUntil(minutes));
          return <DeferOption key={minutes} label={label} detail={detail} onPress={() => apply(minutes)} />;
        })}
      </View>
      {nudgeEnabled && (
        <OnboardingText variant="small" style={styles.center}>{COPY[canNudge ? 'defer.foot' : 'defer.lastNote']}</OnboardingText>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
  eyebrow: { flexDirection: 'row', alignItems: 'center', gap: theme.space(1.5) },
  center: { textAlign: 'center' },
});
