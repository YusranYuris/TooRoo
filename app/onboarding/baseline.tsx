import { Redirect } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ONBOARDING_RULES } from '@/config/rules';
import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { ONBOARDING_COPY } from '@/content/onboarding';
import { formatMinOfDay } from '@/domain/time';
import { useBaseline } from '@/hooks/useBaseline';
import { useOnboardingRoute } from '@/hooks/useOnboardingRoute';
import { AppIcon } from '@/ui/components/AppIcon';
import { BottomSheet } from '@/ui/components/BottomSheet';
import { Card } from '@/ui/components/Card';
import { IconBadge } from '@/ui/components/IconBadge';
import { Chip } from '@/ui/components/Chip';
import { OnboardingLink } from '@/ui/components/OnboardingLink';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { OnboardingTimeWheel } from '@/ui/components/OnboardingTimeWheel';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { SectionLabel } from '@/ui/components/SectionLabel';
import { theme } from '@/ui/theme';

const PRESETS: readonly number[] = ONBOARDING_RULES.WAKE_PRESETS;

export default function Baseline() {
  const resume = useOnboardingRoute('baseline');
  const baseline = useBaseline();
  if (resume) return <Redirect href={resume} />;

  const wakeQuestion = COPY[baseline.earliest ? 'ob.base.wakeQEarliest' : 'ob.base.wakeQ'];
  const custom = !PRESETS.includes(baseline.wake);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <OnboardingLink label={FOUNDATION_COPY.back} back onPress={baseline.back} />
        <View style={styles.step}><Chip label={COPY['ob.base.step']} dot /></View>
      </View>
      <View style={styles.heading}>
        <OnboardingText variant="title" accessibilityRole="header">{COPY['ob.base.bedQ']}</OnboardingText>
        <OnboardingText variant="muted">{COPY['ob.base.bedSub']}</OnboardingText>
      </View>
      <Card>
        <View style={styles.header}>
          <SectionLabel style={styles.grow}>{COPY['ob.base.bedCard']}</SectionLabel>
          <AppIcon name="home" filled />
        </View>
        <OnboardingTimeWheel mode="bed" value={baseline.bed} onChange={baseline.selectBed} />
        <OnboardingText variant="small" style={styles.center}>{COPY['ob.base.bedHint']}</OnboardingText>
      </Card>
      <Card>
        <View style={styles.header}>
          <OnboardingText variant="heading" accessibilityRole="header" style={styles.grow}>{wakeQuestion}</OnboardingText>
          <IconBadge name="sunrise" />
        </View>
        <OnboardingText variant="small">{COPY['ob.base.wakeSub']}</OnboardingText>
        <View style={styles.presets}>
          {PRESETS.map((time) => (
            <Chip key={time} tile label={formatMinOfDay(time)} solidSelected selected={baseline.wake === time} onPress={() => baseline.selectWake(time)} />
          ))}
          <Chip
            tile
            label={custom ? formatMinOfDay(baseline.wake) : COPY['ob.base.wakeCustom']}
            accessibilityLabel={custom ? `${COPY['ob.base.wakeCustom']} ${formatMinOfDay(baseline.wake)}` : COPY['ob.base.wakeCustom']}
            solidSelected
            selected={custom}
            onPress={baseline.openWake}
          />
        </View>
        <OnboardingLink small label={COPY['ob.base.wakeVaries']} onPress={baseline.toggleEarliest} />
      </Card>
      <Card style={styles.info}>
        <AppIcon name="leaf" />
        <OnboardingText variant="small" style={styles.grow}>{COPY['ob.base.info']}</OnboardingText>
      </Card>
      {baseline.largeGap && <OnboardingText variant="accent">{COPY['ob.base.largeGap']}</OnboardingText>}
      {baseline.invalid && <OnboardingText variant="accent" accessibilityLiveRegion="polite">{COPY['ob.base.invalid']}</OnboardingText>}
      <PrimaryButton
        label={COPY['ob.base.next']}
        iconRight={<AppIcon name="arrow" color={theme.color.accentText} />}
        onPress={baseline.next} />
      <BottomSheet visible={baseline.editingWake} title={wakeQuestion} onClose={baseline.closeWake}>
        <OnboardingTimeWheel mode="wake" value={baseline.customWake} onChange={baseline.setCustomWake} />
        <PrimaryButton label={ONBOARDING_COPY.saveWake} onPress={baseline.saveWake} />
      </BottomSheet>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
  step: { flex: 1, alignItems: 'center' },
  heading: { gap: theme.space(2) },
  center: { textAlign: 'center' },
  grow: { flex: 1 },
  presets: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
  info: { flexDirection: 'row', alignItems: 'center', gap: theme.space(3) },
});
