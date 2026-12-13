import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { COPY } from '../../content/copy';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { MoonDecor } from './MoonDecor';
import { OnboardingText } from './OnboardingText';
import { TipRow } from './TipRow';

interface NightCountdownProps {
  minutesLeft: number;
  target: string;
  opacity: number;
}

export function NightCountdown({ minutesLeft, target, opacity }: NightCountdownProps) {
  const dim = useSharedValue(opacity);
  useEffect(() => {
    dim.set(withTiming(opacity, { duration: theme.motion.fade, reduceMotion: ReduceMotion.System }));
  }, [dim, opacity]);
  const dimStyle = useAnimatedStyle(() => ({ opacity: dim.get() }));
  const [before, after] = COPY['home.night.countdown'].split('{mm}');

  return (
    <Animated.View style={dimStyle}>
      <Card style={styles.card}>
        <MoonDecor />
        <View style={styles.phase}>
          <AppIcon name="clock" size={theme.space(4)} />
          <OnboardingText variant="small">{COPY['home.night.phase']}</OnboardingText>
        </View>
        {minutesLeft > 0 ? (
          <OnboardingText variant="heading" style={styles.accent}>
            {before}
            <OnboardingText style={styles.count}>{minutesLeft}</OnboardingText>
            {after}
          </OnboardingText>
        ) : (
          <OnboardingText variant="heading" style={styles.accent}>
            {COPY['home.night.titlePassed'].replace('{target}', target)}
          </OnboardingText>
        )}
        <OnboardingText variant="muted">{COPY['home.night.body']}</OnboardingText>
        <TipRow icon="lamp" title={COPY['home.tip1.title']} sub={COPY['home.tip1.sub']} />
      </Card>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.space(4), padding: theme.space(6), overflow: 'hidden' },
  phase: {
    flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: theme.space(2),
    backgroundColor: theme.color.surfaceAlt, borderRadius: theme.radius.chip,
    paddingHorizontal: theme.space(3), paddingVertical: theme.space(1),
  },
  accent: { color: theme.color.accentSoft },
  count: { color: theme.color.accentSoft, fontFamily: theme.font.semibold, fontSize: theme.font.display },
});
