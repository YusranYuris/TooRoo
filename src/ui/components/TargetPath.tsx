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
        <View style={[styles.line, styles.lineDone]} />
        {[baseline, target, ideal].map((time, index) => {
          const active = index === 1;
          return (
            <View key={LABELS[index]} style={styles.point} accessible accessibilityLabel={`${formatNightMin(time)} ${LABELS[index]}`}>
              <View style={styles.markerBox}>
              <View style={[styles.marker, active && styles.selected]}>
                {index === 0
                  ? <View style={styles.dot} />
                  : <AppIcon name={active ? 'home' : 'flag'} color={active ? theme.color.accentText : theme.color.textMuted} size={theme.space(4)} filled={active} />}
              </View>
              </View>
              <OnboardingText variant={active ? 'accent' : 'small'}>{formatNightMin(time)}</OnboardingText>
              <OnboardingText variant={active ? 'accent' : 'small'} style={[styles.label, active && styles.currentLabel]}>{LABELS[index]}</OnboardingText>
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
    position: 'absolute', left: '16%', right: '16%', top: theme.space(5),
    height: StyleSheet.hairlineWidth, backgroundColor: theme.color.border,
  },
  lineDone: { right: '50%', backgroundColor: theme.color.accent },
  markerBox: { height: theme.space(11), justifyContent: 'center' },
  point: { alignItems: 'center', gap: theme.space(1), flex: 1 },
  marker: {
    width: theme.space(8), height: theme.space(8), borderRadius: theme.radius.chip,
    alignItems: 'center', justifyContent: 'center', backgroundColor: theme.color.surfaceAlt,
  },
  selected: { width: theme.space(11), height: theme.space(11), backgroundColor: theme.color.accentSoft },
  dot: { width: theme.space(2), height: theme.space(2), borderRadius: theme.radius.chip, backgroundColor: theme.color.textMuted },
  label: { textAlign: 'center' },
  currentLabel: {
    backgroundColor: theme.color.chipWarm, borderRadius: theme.radius.button, overflow: 'hidden',
    paddingHorizontal: theme.space(2), paddingVertical: theme.space(0.5),
  },
});
