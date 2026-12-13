import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { INSIGHT_COPY } from '@/content/insight';
import { useWeekSummary } from '@/hooks/useWeekSummary';
import { AchievementCard } from '@/ui/components/AchievementCard';
import { AppIcon } from '@/ui/components/AppIcon';
import { Chip } from '@/ui/components/Chip';
import { DeviationChart } from '@/ui/components/DeviationChart';
import { HomeMessageCard } from '@/ui/components/HomeMessageCard';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { ProgressCard } from '@/ui/components/ProgressCard';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { SecondaryButton } from '@/ui/components/SecondaryButton';
import { TabHeader } from '@/ui/components/TabHeader';
import { TriggerBreakdownCard } from '@/ui/components/TriggerBreakdownCard';
import { theme } from '@/ui/theme';

export default function Insight() {
  const { summary, share } = useWeekSummary();

  return (
    <ScreenContainer edges={['top', 'left', 'right']}>
      <TabHeader title={FOUNDATION_COPY.tabs.insight} avatar />
      <View style={styles.titleRow}>
        <View>
          <OnboardingText variant="small">{COPY['ins.kicker']}</OnboardingText>
          <OnboardingText variant="heading">{COPY['ins.title']}</OnboardingText>
        </View>
        {summary && <Chip label={summary.range} />}
      </View>
      {!summary ? <HomeMessageCard message={INSIGHT_COPY.empty} /> : (
        <>
          {summary.notice
            ? <HomeMessageCard message={summary.notice} />
            : <AchievementCard {...summary.achievement} />}
          <DeviationChart {...summary.chart} />
          <TriggerBreakdownCard {...summary.triggers} />
          {summary.progress && <ProgressCard {...summary.progress} />}
          {summary.ready && (
            <PrimaryButton label={COPY['ins.toReflection']} onPress={() => router.push('/insight/reflection')} />
          )}
          {summary.progress && (
            <SecondaryButton label={COPY['ins.share']} icon={<AppIcon name="share" color={theme.color.text} />} onPress={share} />
          )}
        </>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  titleRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: theme.space(2) },
});
