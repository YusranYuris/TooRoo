import { StyleSheet, View } from 'react-native';

import { MORNING_RULES, ONBOARDING_RULES, RULES } from '../../config/rules';
import { ONBOARDING_COPY } from '../../content/onboarding';
import { HOURS_PER_DAY, MINUTES_PER_HOUR } from '../../domain/time';
import { theme } from '../theme';
import { OnboardingText } from './OnboardingText';
import { WheelColumn } from './WheelColumn';

function makeHours(first: number, last: number) {
  const count = ((last - first + HOURS_PER_DAY) % HOURS_PER_DAY) + 1;
  return Array.from({ length: count }, (_, index) => (first + index) % HOURS_PER_DAY);
}

function makeMinutes(step: number) {
  return Array.from({ length: MINUTES_PER_HOUR / step }, (_, index) => index * step);
}

const OPTIONS = {
  bed: {
    hours: makeHours(ONBOARDING_RULES.BEDTIME_FIRST_HOUR, ONBOARDING_RULES.BEDTIME_LAST_HOUR),
    minutes: makeMinutes(ONBOARDING_RULES.BEDTIME_MINUTE_STEP),
    hourLabel: ONBOARDING_COPY.bedtimeHours,
    minuteLabel: ONBOARDING_COPY.bedtimeMinutes,
  },
  wake: {
    hours: makeHours(ONBOARDING_RULES.WAKE_FIRST_HOUR, ONBOARDING_RULES.WAKE_LAST_HOUR),
    minutes: makeMinutes(ONBOARDING_RULES.WAKE_MINUTE_STEP),
    hourLabel: ONBOARDING_COPY.wakeHours,
    minuteLabel: ONBOARDING_COPY.wakeMinutes,
  },
  // Koreksi jam tidur di log pagi: seluruh jendela malam 18.00–11.55.
  log: {
    hours: makeHours(RULES.NIGHT_START_HOUR, RULES.NIGHT_END_HOUR - 1),
    minutes: makeMinutes(MORNING_RULES.EDIT_MINUTE_STEP),
    hourLabel: ONBOARDING_COPY.bedtimeHours,
    minuteLabel: ONBOARDING_COPY.bedtimeMinutes,
  },
};

export function OnboardingTimeWheel({ mode, value, onChange }: {
  mode: keyof typeof OPTIONS;
  value: number;
  onChange: (value: number) => void;
}) {
  const options = OPTIONS[mode];
  const hour = Math.floor(value / MINUTES_PER_HOUR);
  const minute = value % MINUTES_PER_HOUR;
  return (
    <View style={styles.row}>
      <WheelColumn
        side="left" options={options.hours} value={hour} label={options.hourLabel}
        onChange={(next) => onChange(next * MINUTES_PER_HOUR + minute)}
      />
      <View style={styles.separatorBox}>
        <OnboardingText aria-hidden style={styles.separator}>.</OnboardingText>
      </View>
      <WheelColumn
        side="right" options={options.minutes} value={minute} label={options.minuteLabel}
        onChange={(next) => onChange(hour * MINUTES_PER_HOUR + next)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  separatorBox: {
    minHeight: theme.tapTarget, justifyContent: 'center', paddingHorizontal: theme.space(1),
    backgroundColor: theme.color.surfaceAlt,
  },
  separator: { color: theme.color.accent, fontFamily: theme.font.semibold, fontSize: theme.font.display },
});
