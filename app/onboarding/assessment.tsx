import { Redirect } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';

import { BPS_ITEMS } from '@/content/bps';
import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { ONBOARDING_COPY } from '@/content/onboarding';
import { useAssessment } from '@/hooks/useAssessment';
import { useOnboardingRoute } from '@/hooks/useOnboardingRoute';
import { AppIcon } from '@/ui/components/AppIcon';
import { BpsOptions } from '@/ui/components/BpsOptions';
import { Card } from '@/ui/components/Card';
import { IconBadge } from '@/ui/components/IconBadge';
import { OnboardingLink } from '@/ui/components/OnboardingLink';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { SectionLabel } from '@/ui/components/SectionLabel';
import { theme } from '@/ui/theme';

const ENTER = FadeIn.duration(theme.motion.quick).reduceMotion(ReduceMotion.System);

export default function Assessment() {
  const resume = useOnboardingRoute('assessment');
  const assessment = useAssessment();
  const { item, highlighting, position } = assessment;
  if (resume) return <Redirect href={resume} />;

  const current = Math.min(position + 1, BPS_ITEMS.length);
  const count = COPY['ob.bps.count'].replace('{n}', String(current));

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <OnboardingLink label={FOUNDATION_COPY.back} back disabled={highlighting} onPress={assessment.back} />
        {item && <OnboardingLink label={COPY['ob.bps.skip']} disabled={highlighting} onPress={assessment.skip} />}
      </View>
      <View accessible accessibilityRole="progressbar" accessibilityLabel={COPY['ob.bps.stage']} accessibilityValue={{ text: count }}>
        <View style={styles.header}>
          <SectionLabel>{COPY['ob.bps.stage']}</SectionLabel>
          <OnboardingText variant="accent">{count}</OnboardingText>
        </View>
        <View style={styles.track}>
          <View style={[styles.progress, { width: `${current / BPS_ITEMS.length * 100}%` }]} />
        </View>
      </View>
      <Card style={styles.context}>
        <IconBadge name="home" square filled />
        <View style={styles.contextCopy}>
          <OnboardingText>{COPY['ob.bps.contextTitle']}</OnboardingText>
          <OnboardingText variant="accent">{COPY['ob.bps.contextSub']}</OnboardingText>
        </View>
      </Card>
      {!assessment.notificationsEnabled && position === 0 && (
        <OnboardingText variant="small">{COPY['ob.welcome.skipNote']}</OnboardingText>
      )}
      {item ? (
        <Animated.View key={item.id} entering={ENTER} style={styles.content}>
          <View style={styles.question}>
            <View style={styles.label}>
              <View style={styles.dot} />
              <OnboardingText variant="small">{COPY['ob.bps.label'].replace('{nn}', String(current).padStart(2, '0'))}</OnboardingText>
            </View>
            <OnboardingText variant="heading" accessibilityRole="header" style={styles.statement}>{item.text}</OnboardingText>
          </View>
          <BpsOptions selected={assessment.selected} disabled={highlighting} onSelect={assessment.answer} />
          <View style={styles.auto}>
              <AppIcon name="sparkle" size={theme.space(4)} />
              <OnboardingText variant="small" style={styles.autoText}>{COPY['ob.bps.auto']}</OnboardingText>
            </View>
        </Animated.View>
      ) : (
        <Animated.View key="result" entering={ENTER} style={styles.content}>
          <Card>
            <OnboardingText variant="heading" accessibilityRole="header">{ONBOARDING_COPY.assessmentResult}</OnboardingText>
            <OnboardingText>{assessment.interpretation}</OnboardingText>
          </Card>
          <PrimaryButton label={ONBOARDING_COPY.assessmentNext} onPress={assessment.next} />
        </Animated.View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: theme.space(2) },
  track: { height: theme.space(1.5), backgroundColor: theme.color.surfaceAlt, borderRadius: theme.radius.chip, marginTop: theme.space(1) },
  progress: { height: '100%', backgroundColor: theme.color.accent, borderRadius: theme.radius.chip },
  context: { flexDirection: 'row', alignItems: 'center', gap: theme.space(4) },
  contextCopy: { flex: 1 },
  content: { gap: theme.space(5) },
  question: { gap: theme.space(2) },
  label: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
  dot: { width: theme.space(1.5), height: theme.space(1.5), borderRadius: theme.radius.chip, backgroundColor: theme.color.accent },
  statement: { fontSize: theme.font.headline },
  auto: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: theme.space(2) },
  autoText: { flexShrink: 1, textAlign: 'center' },
});
