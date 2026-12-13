import { Redirect } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { ONBOARDING_COPY } from '@/content/onboarding';
import { formatNightMin } from '@/domain/time';
import { useInitialTarget } from '@/hooks/useInitialTarget';
import { useOnboardingRoute } from '@/hooks/useOnboardingRoute';
import { AppIcon } from '@/ui/components/AppIcon';
import { Card } from '@/ui/components/Card';
import { Chip } from '@/ui/components/Chip';
import { IconBadge } from '@/ui/components/IconBadge';
import { MoonDecor } from '@/ui/components/MoonDecor';
import { OnboardingLink } from '@/ui/components/OnboardingLink';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { SectionLabel } from '@/ui/components/SectionLabel';
import { TargetPath } from '@/ui/components/TargetPath';
import { theme } from '@/ui/theme';

export default function Target() {
  const resume = useOnboardingRoute('target');
  const target = useInitialTarget();
  if (resume) return <Redirect href={resume} />;
  const { baseline, ideal, proposed, delta, reason } = target;

  return (
    <ScreenContainer>
      <View style={styles.row}>
        <OnboardingLink label={FOUNDATION_COPY.back} back onPress={target.back} />
        <AppIcon name="home" color={theme.color.textMuted} />
        <SectionLabel style={styles.grow}>{COPY['ob.target.header']}</SectionLabel>
      </View>
      <View style={styles.heading}>
        <OnboardingText variant="title" accessibilityRole="header">{COPY['ob.target.title']}</OnboardingText>
        <OnboardingText variant="muted">{COPY['ob.target.sub']}</OnboardingText>
      </View>
      <Card style={styles.hero}>
        <MoonDecor />
        <View style={styles.badges}>
          <OnboardingText variant="muted">{COPY['ob.target.week']}</OnboardingText>
          {delta > 0 && <Chip label={COPY['ob.target.delta'].replace('{n}', String(delta))} warm />}
        </View>
        <OnboardingText style={styles.target}>
          {formatNightMin(proposed.targetMin)}<OnboardingText variant="muted"> WIB</OnboardingText>
        </OnboardingText>
      </Card>
      <TargetPath baseline={baseline} target={proposed.targetMin} ideal={ideal} />
      <Card style={styles.row}>
        <IconBadge name="home" square filled />
        <View style={styles.grow}>
          <OnboardingText>{reason}</OnboardingText>
          {delta > 0 && <OnboardingText variant="small">{COPY['ob.target.reasonBody']}</OnboardingText>}
          {proposed.capped && <OnboardingText variant="accent">{COPY['ob.target.capped']}</OnboardingText>}
        </View>
      </Card>
      <Card style={styles.noGuilt}>
        <AppIcon name="info" />
        <OnboardingText variant="small" style={styles.grow}>{COPY['ob.target.noGuilt']}</OnboardingText>
      </Card>
      {target.failed && <OnboardingText variant="accent" accessibilityLiveRegion="polite">{ONBOARDING_COPY.targetSaveFailed}</OnboardingText>}
      <PrimaryButton
        label={COPY['ob.target.use']}
        iconRight={<AppIcon name="arrow" color={theme.color.accentText} />}
        onPress={target.save}
      />
      {!proposed.maintain && (
        <View style={styles.choices}>
          <Chip tile icon={<AppIcon name="history" size={theme.space(4)} color={theme.color.text} />} label={COPY['ob.target.slower']} selected={target.variant === 'slower'} onPress={() => target.choose('slower')} />
          <Chip tile icon={<AppIcon name="bolt" size={theme.space(4)} color={theme.color.text} />} label={COPY['ob.target.faster']} selected={target.variant === 'faster'} onPress={() => target.choose('faster')} />
        </View>
      )}
      <OnboardingText variant="small" style={styles.center}>{COPY['ob.target.foot']}</OnboardingText>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.space(3) },
  hero: { overflow: 'hidden', padding: theme.space(6) },
  noGuilt: { flexDirection: 'row', alignItems: 'center', paddingVertical: theme.space(3) },
  badges: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: theme.space(2) },
  heading: { gap: theme.space(2) },
  grow: { flex: 1, gap: theme.space(1) },
  target: { color: theme.color.accentSoft, fontFamily: theme.font.semibold, fontSize: theme.font.display },
  choices: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: theme.space(2) },
  center: { textAlign: 'center' },
});
