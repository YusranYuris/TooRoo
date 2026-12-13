import { useMemo, useState } from 'react';

import { validateBaseline } from '../domain/onboarding';
import { MIDNIGHT_NIGHT_MIN, MINUTES_PER_DAY, nightMinToMinOfDay } from '../domain/time';
import { useAppStore } from '../store/useAppStore';

export function useBaseline() {
  const bed = useAppStore((state) => state.onboarding.baselineBedtimeMin);
  const wake = useAppStore((state) => state.onboarding.wakeMinOfDay);
  const earliest = useAppStore((state) => state.onboarding.wakeIsEarliestOfWeek);
  const update = useAppStore((state) => state.updateOnboarding);
  const [editingWake, setEditingWake] = useState(false);
  const [customWake, setCustomWake] = useState(wake);
  const [submitted, setSubmitted] = useState(false);
  const validation = useMemo(() => validateBaseline(bed, wake), [bed, wake]);

  function selectWake(value: number) {
    setSubmitted(false);
    update({ wakeMinOfDay: value, targetVariant: 'standard' });
  }

  return {
    bed: nightMinToMinOfDay(bed), wake, earliest, editingWake, customWake, setCustomWake,
    largeGap: validation.valid && validation.largeGap,
    invalid: submitted && !validation.valid,
    selectBed: (minOfDay: number) => {
      setSubmitted(false);
      update({ baselineBedtimeMin: (minOfDay + MIDNIGHT_NIGHT_MIN) % MINUTES_PER_DAY, targetVariant: 'standard' });
    },
    selectWake,
    toggleEarliest: () => update({ wakeIsEarliestOfWeek: !earliest }),
    openWake: () => {
      setCustomWake(wake);
      setEditingWake(true);
    },
    closeWake: () => setEditingWake(false),
    saveWake: () => {
      selectWake(customWake);
      setEditingWake(false);
    },
    back: () => update({ step: 'assessment', bpsSkipped: false }),
    next: () => {
      setSubmitted(true);
      if (validation.valid) update({ step: 'target' });
    },
  };
}
