import { useMemo, useState } from 'react';

import { COPY } from '../content/copy';
import { firstTarget, type TargetVariant } from '../domain/onboarding';
import { finalTarget } from '../domain/time';
import { useAppStore } from '../store/useAppStore';

export function useInitialTarget() {
  const baseline = useAppStore((state) => state.onboarding.baselineBedtimeMin);
  const wake = useAppStore((state) => state.onboarding.wakeMinOfDay);
  const variant = useAppStore((state) => state.onboarding.targetVariant);
  const update = useAppStore((state) => state.updateOnboarding);
  const finish = useAppStore((state) => state.finishOnboarding);
  const [failed, setFailed] = useState(false);
  const ideal = finalTarget(wake);
  const proposed = useMemo(() => firstTarget(baseline, ideal, variant), [baseline, ideal, variant]);
  const delta = baseline - proposed.targetMin;
  const reason = proposed.maintain
    ? COPY['ob.target.reasonKeep']
    : variant === 'slower'
      ? COPY['ob.target.slowerNote']
      : COPY['ob.target.reasonTitle'].replace('{n}', String(delta));

  return {
    baseline, ideal, proposed, delta, reason, variant, failed,
    choose: (next: TargetVariant) => update({ targetVariant: next }),
    back: () => update({ step: 'baseline' }),
    save: () => { if (!finish()) setFailed(true); },
  };
}
