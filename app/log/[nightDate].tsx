import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { LOG_COPY } from '@/content/log';
import { useNightDetail } from '@/hooks/useNightDetail';
import { AppIcon } from '@/ui/components/AppIcon';
import { BottomSheet } from '@/ui/components/BottomSheet';
import { Card } from '@/ui/components/Card';
import { LogStatusChip } from '@/ui/components/LogStatusChip';
import { LogTimeEditor } from '@/ui/components/LogTimeEditor';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { SecondaryButton } from '@/ui/components/SecondaryButton';
import { TabHeader } from '@/ui/components/TabHeader';
import { TriggerPicker } from '@/ui/components/TriggerPicker';
import { theme } from '@/ui/theme';

export default function NightDetail() {
  const { nightDate } = useLocalSearchParams<{ nightDate: string }>();
  const { detail, editable, sheet, ...actions } = useNightDetail(nightDate);

  return (
    <>
      <ScreenContainer>
        <TabHeader title={FOUNDATION_COPY.logDetail} />
        {detail ? (
          <>
            <Card style={styles.card}>
              <OnboardingText variant="small">{detail.date}</OnboardingText>
              <OnboardingText variant="small">{LOG_COPY.bedtime}</OnboardingText>
              <View style={styles.timeRow}>
                <OnboardingText variant="title">{detail.time ?? '—'}</OnboardingText>
                {detail.late && <OnboardingText variant="muted">{detail.late}</OnboardingText>}
                {detail.kind === 'pending' && <OnboardingText variant="small">{COPY['log.pendingHint']}</OnboardingText>}
              </View>
              <OnboardingText variant="muted">{detail.target}</OnboardingText>
              {detail.kind !== 'miss' && (
                <View style={styles.status}><LogStatusChip kind={detail.kind} triggerId={null} /></View>
              )}
            </Card>
            {detail.kind === 'miss' && (
              <Card>
                <OnboardingText variant="small">{LOG_COPY.trigger}</OnboardingText>
                <OnboardingText>{detail.triggerLabel}</OnboardingText>
                {detail.triggerNote && <OnboardingText variant="muted">{detail.triggerNote}</OnboardingText>}
              </Card>
            )}
            {detail.notice && <OnboardingText variant="muted">{detail.notice}</OnboardingText>}
            {detail.kind === 'pending' && (
              <PrimaryButton
                label={COPY['log.confirm']}
                icon={<AppIcon name="check" color={theme.color.accentText} />}
                onPress={actions.confirm}
              />
            )}
            {editable && (
              <SecondaryButton
                label={LOG_COPY.editTime}
                icon={<AppIcon name="pencil" color={theme.color.text} />}
                onPress={actions.openTime}
              />
            )}
            {editable && detail.kind === 'miss' && (
              <SecondaryButton
                label={detail.triggerId ? LOG_COPY.editTrigger : LOG_COPY.addTrigger}
                icon={<AppIcon name="note" color={theme.color.text} />}
                onPress={actions.openTrigger}
              />
            )}
          </>
        ) : (
          <OnboardingText variant="muted">{LOG_COPY.missing}</OnboardingText>
        )}
        <SecondaryButton
          label={FOUNDATION_COPY.back}
          onPress={() => {
            if (router.canGoBack()) router.back();
            else router.replace('/(tabs)/log');
          }}
        />
      </ScreenContainer>
      {detail && (
        <BottomSheet
          visible={sheet !== null}
          title={sheet === 'trigger' ? COPY['trigger.title'] : LOG_COPY.editTime}
          icon={<AppIcon name="home" size={theme.space(6)} />}
          onClose={actions.closeSheet}
        >
          {sheet === 'time' && <LogTimeEditor initialMin={detail.initialMin} onSave={actions.saveTime} />}
          {sheet === 'trigger' && (
            <TriggerPicker
              initialId={detail.triggerId}
              initialNote={detail.triggerNote ?? ''}
              onSave={actions.saveTrigger}
            />
          )}
        </BottomSheet>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.space(2) },
  timeRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: theme.space(2) },
  status: { flexDirection: 'row' },
});
