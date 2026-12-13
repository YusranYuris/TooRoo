import { COPY } from '../content/copy';
import { INTENTIONS, UNKNOWN_INTENTION } from '../content/intentions';
import { TRIGGERS } from '../content/triggers';
import { findingStep } from '../domain/reflection';
import { weekNights } from '../domain/weekClose';
import { useAppStore } from '../store/useAppStore';

export function useReflection() {
  const week = useAppStore((state) => state.weeks.at(-1));
  const nights = useAppStore((state) => state.nights);
  const answer = useAppStore((state) => state.answerWeekFinding);
  const choose = useAppStore((state) => state.chooseIntention);
  if (week?.state !== 'ready') return null;

  const step = findingStep(week.finding);
  const trigger = TRIGGERS.find(({ id }) => id === step.triggerId);
  const count = weekNights(week, nights)
    .filter((night) => night.status === 'confirmed' && night.triggerId === step.triggerId).length;
  const confirmed = week.finding?.confirmedTriggerId;
  const group = Object.entries(INTENTIONS).find(([key]) => key === confirmed)?.[1] ?? INTENTIONS.general;

  return {
    weekLabel: COPY['ref.week'].replace('{n}', String(week.index)),
    finding: trigger ? {
      second: step.second,
      trigger: trigger.longLabel,
      headline: step.second
        ? COPY['ref.finding2'].replace('{trigger}', trigger.longLabel).replace('{n}', String(count))
        : COPY['ref.finding'],
      detail: step.second ? null : COPY['ref.findingDetail']
        .replace('{missed}', String((week.validCount ?? 0) - (week.hitCount ?? 0)))
        .replace('{n}', String(count)).replace('{trigger}', trigger.longLabel),
      answer: step.answer,
    } : null,
    intention: step.resolved ? {
      question: COPY['ref.intentionQ'].replace('{situasi}', group.situation),
      options: [...group.options, UNKNOWN_INTENTION],
      selectedId: week.intention?.id ?? null,
    } : null,
    canContinue: week.intention !== null,
    answer,
    choose,
  };
}
