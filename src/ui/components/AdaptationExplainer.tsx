import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';

import { COPY } from '../../content/copy';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingText } from './OnboardingText';

export function AdaptationExplainer() {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.box}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={COPY['adapt.explainerTitle']}
        accessibilityState={{ expanded: open }}
        onPress={() => {
          void Haptics.selectionAsync().catch(() => {});
          setOpen((value) => !value);
        }}
        style={({ pressed }) => [styles.header, pressed && styles.pressed]}
      >
        <OnboardingText variant="small" style={styles.title}>{COPY['adapt.explainerTitle']}</OnboardingText>
        <View style={{ transform: [{ rotate: open ? '-90deg' : '90deg' }] }}>
          <AppIcon name="chevron" color={theme.color.textMuted} />
        </View>
      </Pressable>
      {open && (
        <Animated.View entering={FadeIn.duration(theme.motion.quick).reduceMotion(ReduceMotion.System)}>
          <OnboardingText variant="small" style={styles.body}>{COPY['adapt.explainerBody']}</OnboardingText>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: theme.radius.button, backgroundColor: theme.color.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2), minHeight: theme.tapTarget, paddingHorizontal: theme.space(3) },
  title: { flex: 1, color: theme.color.text },
  body: { paddingHorizontal: theme.space(3), paddingBottom: theme.space(3) },
  pressed: { opacity: 0.76 },
});
