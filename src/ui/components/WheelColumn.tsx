import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

import { ONBOARDING_COPY } from '../../content/onboarding';
import { theme } from '../theme';
import { OnboardingText } from './OnboardingText';

const SWIPE_PROJECTION_SECONDS = 0.12;
const SWIPE_STEP_DISTANCE = theme.tapTarget / 2;

interface WheelColumnProps {
  options: readonly number[];
  value: number;
  label: string;
  onChange: (value: number) => void;
  side: 'left' | 'right';
}

export function WheelColumn({ options, value, label, onChange, side }: WheelColumnProps) {
  const index = options.indexOf(value);
  const previous = options[index - 1];
  const next = options[index + 1];
  const display = (number: number) => String(number).padStart(2, '0');

  const choose = (option: number | undefined) => {
    if (option === undefined) return;
    void Haptics.selectionAsync().catch(() => {});
    onChange(option);
  };

  const gesture = Gesture.Pan()
    .activeOffsetY([-theme.space(3), theme.space(3)])
    .runOnJS(true)
    .onEnd(({ translationY, velocityY }) => {
      if (Math.abs(translationY) < theme.space(4)) return;
      const projected = Math.abs(translationY) + Math.abs(velocityY) * SWIPE_PROJECTION_SECONDS;
      const steps = Math.max(1, Math.round(projected / SWIPE_STEP_DISTANCE));
      const destination = index - Math.sign(translationY) * steps;
      const bounded = Math.max(0, Math.min(options.length - 1, destination));
      if (bounded !== index) choose(options[bounded]);
    });

  const renderNeighbor = (option: number | undefined) => option === undefined ? <View style={styles.slot} /> : (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={ONBOARDING_COPY.wheelOption.replace('{field}', label).replace('{value}', display(option))}
      onPress={() => choose(option)}
      style={({ pressed }) => [styles.slot, pressed && styles.pressed]}
    >
      <OnboardingText style={styles.neighbor}>{display(option)}</OnboardingText>
    </Pressable>
  );

  return (
    <GestureDetector gesture={gesture}>
      <View style={styles.column}>
        {renderNeighbor(previous)}
        <View
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={label}
          accessibilityValue={{ text: display(value) }}
          accessibilityActions={[
            { name: 'increment', label: next === undefined ? undefined : display(next) },
            { name: 'decrement', label: previous === undefined ? undefined : display(previous) },
          ]}
          onAccessibilityAction={({ nativeEvent }) => {
            if (nativeEvent.actionName === 'increment') choose(next);
            if (nativeEvent.actionName === 'decrement') choose(previous);
          }}
          style={[styles.slot, styles.active, styles[side]]}
        >
          <OnboardingText style={styles.number}>{display(value)}</OnboardingText>
        </View>
        {renderNeighbor(next)}
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  column: { flex: 1 },
  slot: { minHeight: theme.tapTarget, justifyContent: 'center', alignItems: 'center', paddingHorizontal: theme.space(1) },
  active: { backgroundColor: theme.color.surfaceAlt },
  left: { borderTopLeftRadius: theme.radius.button, borderBottomLeftRadius: theme.radius.button },
  right: { borderTopRightRadius: theme.radius.button, borderBottomRightRadius: theme.radius.button },
  pressed: { opacity: 0.65 },
  number: { color: theme.color.accent, fontFamily: theme.font.semibold, fontSize: theme.font.display },
  neighbor: { color: theme.color.textMuted, fontFamily: theme.font.medium, fontSize: theme.font.title, opacity: 0.6 },
});
