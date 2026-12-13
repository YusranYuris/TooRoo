import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, View } from 'react-native';

import { BPS_OPTIONS } from '../../content/bps';
import type { BpsAnswer } from '../../domain/onboarding';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingText } from './OnboardingText';

const ANSWERS = [1, 2, 3, 4, 5] as const;

interface BpsOptionsProps {
  selected: BpsAnswer | null;
  disabled: boolean;
  onSelect: (answer: BpsAnswer) => void;
}

export function BpsOptions({ selected, disabled, onSelect }: BpsOptionsProps) {
  return (
    <View style={styles.options}>
      {ANSWERS.map((answer) => {
        const checked = selected === answer;
        return (
          <Pressable
            key={answer}
            accessibilityRole="radio"
            accessibilityLabel={BPS_OPTIONS[answer]}
            accessibilityState={{ checked, disabled }}
            disabled={disabled}
            onPress={() => {
              void Haptics.selectionAsync().catch(() => {});
              onSelect(answer);
            }}
            style={({ pressed }) => [styles.option, checked && styles.selected, pressed && styles.pressed]}
          >
            <View style={[styles.dot, checked && styles.selectedDot]}>
              {checked && <View style={styles.dotCore} />}
            </View>
            <OnboardingText style={[styles.label, checked && styles.selectedLabel]}>{BPS_OPTIONS[answer]}</OnboardingText>
            {checked && (
              <View style={styles.checkBadge}>
                <AppIcon name="check" size={theme.space(3)} color={theme.color.accent} />
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  options: { gap: theme.space(3) },
  option: {
    flexDirection: 'row', gap: theme.space(4), alignItems: 'center',
    minHeight: theme.tapTarget, padding: theme.space(4),
    backgroundColor: theme.color.surface, borderRadius: theme.radius.button,
  },
  selected: { backgroundColor: theme.color.accent },
  pressed: { opacity: 0.76 },
  dot: { width: theme.space(5), height: theme.space(5), borderRadius: theme.radius.chip, backgroundColor: theme.color.neutralBar },
  selectedDot: { backgroundColor: theme.color.accentText, alignItems: 'center', justifyContent: 'center' },
  dotCore: { width: theme.space(2), height: theme.space(2), borderRadius: theme.radius.chip, backgroundColor: theme.color.accent },
  checkBadge: {
    width: theme.space(5), height: theme.space(5), alignItems: 'center', justifyContent: 'center',
    borderRadius: theme.radius.chip, backgroundColor: theme.color.accentText,
  },
  label: { flex: 1 },
  selectedLabel: { color: theme.color.accentText },
});
