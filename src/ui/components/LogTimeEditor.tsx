import { useState } from 'react';

import { COPY } from '../../content/copy';
import { minOfDayToNightMin, nightMinToMinOfDay } from '../../domain/time';
import type { NightMin } from '../../domain/types';
import { OnboardingTimeWheel } from './OnboardingTimeWheel';
import { PrimaryButton } from './PrimaryButton';

export function LogTimeEditor({ initialMin, onSave }: { initialMin: NightMin; onSave: (actualMin: NightMin) => void }) {
  const [value, setValue] = useState(() => nightMinToMinOfDay(initialMin));
  return (
    <>
      <OnboardingTimeWheel mode="log" value={value} onChange={setValue} />
      <PrimaryButton label={COPY['home.log.save']} onPress={() => onSave(minOfDayToNightMin(value))} />
    </>
  );
}
