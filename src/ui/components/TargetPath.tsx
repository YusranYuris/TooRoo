import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import { formatNightMin } from '../../domain/time';
import type { NightMin } from '../../domain/types';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingText } from './OnboardingText';
import { SectionLabel } from './SectionLabel';

const LABELS = COPY['ob.target.pathLabels'].split(' · ');

export function TargetPath({ baseline, target, ideal }: { baseline: NightMin; target: NightMin; ideal: NightMin }) {
  return (
    <View style={styles.path}>
      <SectionLabel>{COPY['ob.target.path']}</SectionLabel>
      <View style={styles.row}>
        <View style={styles.line} />
        {[baseline, target, ideal].map((time, index) => {
          const active = index === 1;
          return (
            <View key={LABELS[index]} style={styles.point}>
              <View style={[styles.marker, active && styles.selected]}>
                {index === 0
                  ? <View style={styles.dot} />
                  : <AppIcon name={active ? 'home' : 'flag'} color={active ? theme.color.accentText : theme.color.textMuted} size={theme.space(4)} filled={active} />}
              </View>
              <OnboardingText variant={active ? 'accent' : 'small'}>{formatNightMin(time)}</OnboardingText>
              <OnboardingText variant={active ? 'accent' : 'small'} style={styles.label}>{LABELS[index]}</OnboardingText>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  path: { gap: theme.space(3), paddingVertical: theme.space(2) },
  row: { flexDirection: 'row' },
  line: {
    position: 'absolute', left: '16%', right: '16%', top: theme.space(4),
    height: StyleSheet.hairlineWidth, backgroundColor: theme.color.border,
  },
  point: { alignItems: 'center', gap: theme.space(1), flex: 1 },
  marker: {
    width: theme.space(8), height: theme.space(8), borderRadius: theme.radius.chip,
    alignItems: 'center', justifyContent: 'center', backgroundColor: theme.color.surfaceAlt,
  },
  selected: { backgroundColor: theme.color.accentSoft },
  dot: { width: theme.space(2), height: theme.space(2), borderRadius: theme.radius.chip, backgroundColor: theme.color.textMuted },
  label: { textAlign: 'center' },
});
