import { useEffect, useMemo, useRef, useState } from 'react';

import { ONBOARDING_RULES } from '../config/rules';
import { BPS_INTERPRETATIONS, BPS_ITEMS } from '../content/bps';
import { scoreBps, type BpsAnswer } from '../domain/onboarding';
import { useAppStore } from '../store/useAppStore';
import { theme } from '../ui/theme';

export function useAssessment() {
  const answers = useAppStore((state) => state.onboarding.bpsAnswers);
  const index = useAppStore((state) => state.onboarding.bpsIndex);
  const notificationsEnabled = useAppStore((state) => state.settings.notificationsEnabled);
  const update = useAppStore((state) => state.updateOnboarding);
  const [highlight, setHighlight] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const position = highlight ?? index;
  const item = BPS_ITEMS[position];
  const score = useMemo(() => scoreBps(answers), [answers]);
  const interpretation = score === null ? null : BPS_INTERPRETATIONS[
    score >= ONBOARDING_RULES.BPS_HIGH_FROM ? 'high' : score >= ONBOARDING_RULES.BPS_MID_FROM ? 'mid' : 'low'
  ];

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function answer(value: BpsAnswer) {
    if (!item || timer.current) return;
    setHighlight(index);
    const next = [...answers];
    next[index] = value;
    update({ bpsAnswers: next, bpsIndex: index + 1, bpsSkipped: false });
    timer.current = setTimeout(() => {
      timer.current = null;
      setHighlight(null);
    }, theme.motion.quick);
  }

  function back() {
    if (timer.current) return;
    if (index > 0) update({ bpsIndex: index - 1 });
    else update({ step: 'welcome' });
  }

  return {
    item, position, interpretation, answer, back, notificationsEnabled,
    selected: answers[position] ?? null,
    highlighting: highlight !== null,
    skip: () => update({ bpsSkipped: true, step: 'baseline' }),
    next: () => update({ bpsSkipped: false, step: 'baseline' }),
  };
}
