import { Redirect } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { ONBOARDING_COPY } from '@/content/onboarding';
import { useOnboardingRoute } from '@/hooks/useOnboardingRoute';
import { useWelcome } from '@/hooks/useWelcome';
import { AppIcon } from '@/ui/components/AppIcon';
import { Card } from '@/ui/components/Card';
import { OnboardingLink } from '@/ui/components/OnboardingLink';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { theme } from '@/ui/theme';

const STORED = [COPY['ob.welcome.item1'], COPY['ob.welcome.item2'], COPY['ob.welcome.item3']];
const NEVER = COPY['ob.welcome.never'].split(' · ');

export default function Welcome() {
  const resume = useOnboardingRoute('welcome');
  const { allow, skip, pending } = useWelcome();
  if (resume) return <Redirect href={resume} />;

  return (
    <ScreenContainer>
      <View style={styles.hero}>
        <View style={styles.moon}><AppIcon name="home" size={theme.space(8)} filled /></View>
        <OnboardingText variant="title" accessibilityRole="header">{FOUNDATION_COPY.appName}</OnboardingText>
        <OnboardingText variant="muted" style={styles.center}>{COPY['ob.welcome.tagline']}</OnboardingText>
      </View>
      <Card>
        <View style={styles.row}>
          <AppIcon name="shield" />
          <View style={styles.grow}>
            <OnboardingText variant="heading">{COPY['ob.welcome.storedTitle']}</OnboardingText>
            <OnboardingText variant="small">{COPY['ob.welcome.storedSub']}</OnboardingText>
          </View>
        </View>
        {STORED.map((item) => {
          const [title, caption] = item.split(' — ');
          return (
            <View key={title} style={styles.row}>
              <AppIcon name="check" size={theme.space(4)} />
              <View style={styles.grow}>
                <OnboardingText>{title}</OnboardingText>
                <OnboardingText variant="small">{caption}</OnboardingText>
              </View>
            </View>
          );
        })}
      </Card>
      <Card>
        <View style={styles.row}>
          <AppIcon name="lock" color={theme.color.textMuted} />
          <View style={styles.grow}>
            <OnboardingText variant="heading">{COPY['ob.welcome.neverTitle']}</OnboardingText>
            <OnboardingText variant="small">{COPY['ob.welcome.neverSub']}</OnboardingText>
          </View>
        </View>
        <View style={styles.grid}>
          {NEVER.map((item) => <OnboardingText key={item} variant="small" style={styles.tile}>{item}</OnboardingText>)}
        </View>
      </Card>
      <OnboardingText variant="small" style={styles.center}>{COPY['ob.welcome.footer']}</OnboardingText>
      <PrimaryButton
        warm
        icon={<AppIcon name="bell" color={theme.color.accentText} />}
        label={pending ? ONBOARDING_COPY.notificationPending : COPY['ob.welcome.allow']}
        disabled={pending}
        onPress={allow}
      />
      <View style={styles.skip}>
        <OnboardingLink label={COPY['ob.welcome.skip']} disabled={pending} onPress={skip} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: theme.space(2), paddingVertical: theme.space(3) },
  moon: {
    width: theme.space(16), height: theme.space(16), borderRadius: theme.radius.chip,
    alignItems: 'center', justifyContent: 'center', backgroundColor: theme.color.surfaceAlt, marginBottom: theme.space(2),
  },
  center: { textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.space(2) },
  grow: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
  tile: {
    flexBasis: '45%', flexGrow: 1, backgroundColor: theme.color.surfaceAlt,
    padding: theme.space(2), borderRadius: theme.radius.button,
  },
  skip: { alignSelf: 'flex-start', paddingHorizontal: theme.space(3) },
});
