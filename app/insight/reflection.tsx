import { Redirect, router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { useReflection } from '@/hooks/useReflection';
import { AppIcon } from '@/ui/components/AppIcon';
import { Card } from '@/ui/components/Card';
import { ChoiceOption } from '@/ui/components/ChoiceOption';
import { Chip } from '@/ui/components/Chip';
import { FindingCard } from '@/ui/components/FindingCard';
import { IconBadge } from '@/ui/components/IconBadge';
import { OnboardingLink } from '@/ui/components/OnboardingLink';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { theme } from '@/ui/theme';

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/(tabs)/insight');
}

export default function Reflection() {
  const reflection = useReflection();
  // Tanpa minggu yang siap direfleksikan (mis. sudah diputuskan) layar ini tidak punya isi.
  if (!reflection) return <Redirect href="/(tabs)/insight" />;
  const { weekLabel, finding, intention, canContinue, answer, choose } = reflection;

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <OnboardingLink back label={FOUNDATION_COPY.back} onPress={goBack} />
        <Chip label={COPY['ref.chip']} dot />
        <OnboardingText variant="small">{weekLabel}</OnboardingText>
      </View>
      <View style={styles.intro}>
        <OnboardingText variant="accent">{COPY['ref.step']}</OnboardingText>
        <OnboardingText variant="title" accessibilityRole="header" style={styles.title}>{COPY['ref.title']}</OnboardingText>
        <OnboardingText variant="muted">{COPY['ref.sub']}</OnboardingText>
      </View>
      {finding && <FindingCard {...finding} onAnswer={answer} />}
      {intention && (
        <Card style={styles.card}>
          <View style={styles.label}>
            <IconBadge name="leaf" square />
            <OnboardingText variant="small" style={styles.flex}>{COPY['ref.stepLabel']}</OnboardingText>
          </View>
          <OnboardingText variant="heading">{intention.question}</OnboardingText>
          <OnboardingText variant="small">{COPY['ref.intentionSub']}</OnboardingText>
          {intention.options.map(({ id, title, subtitle }) => (
            <ChoiceOption
              key={id}
              title={title}
              subtitle={subtitle}
              selected={intention.selectedId === id}
              onPress={() => choose(id)}
            />
          ))}
          <View style={styles.noSanction}>
            <AppIcon name="info" color={theme.color.textMuted} />
            <OnboardingText variant="small" style={styles.flex}>{COPY['ref.noSanction']}</OnboardingText>
          </View>
        </Card>
      )}
      <PrimaryButton
        label={COPY['ref.next']}
        iconRight={<AppIcon name="arrow" color={theme.color.accentText} />}
        disabled={!canContinue}
        // Sheet adaptasi tampil di atas Insight, bukan di atas layar ini.
        onPress={() => router.replace('/insight/adaptation')}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: theme.space(2) },
  intro: { gap: theme.space(2) },
  card: { gap: theme.space(3) },
  title: { fontSize: theme.font.headline },
  flex: { flex: 1 },
  noSanction: { flexDirection: 'row', gap: theme.space(2), padding: theme.space(3), borderRadius: theme.radius.button, backgroundColor: theme.color.bg },
  label: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
});
