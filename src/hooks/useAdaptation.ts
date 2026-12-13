import { useEffect, useState } from 'react';

import { ADAPTATION_ACTIONS, ADAPTATION_MESSAGES, DIAGNOSTIC_OPTIONS } from '../content/adaptation';
import { COPY } from '../content/copy';
import type { ProposalAction } from '../domain/adaptation';
import { formatNightMin } from '../domain/time';
import type { AppState } from '../domain/types';
import { useAppStore } from '../store/useAppStore';
import { theme } from '../ui/theme';

function sheetContent({ weeks, profile }: Pick<AppState, 'weeks' | 'profile'>) {
  const week = weeks.at(-1);
  const proposal = week?.state === 'ready' ? week.proposal : null;
  if (!week || !proposal || !profile) return null;

  const from = formatNightMin(proposal.from);
  const change = proposal.kind === 'advance' || proposal.kind === 'retreat' ? proposal : null;
  const to = change && formatNightMin(change.to);
  const message = ADAPTATION_MESSAGES[proposal.kind === 'hold' ? proposal.reason : proposal.kind];
  const fill = (template: string) => template
    .replace('{delta}', String(change ? Math.abs(change.to - change.from) : 0))
    .replace('{hits}', String(week.hitCount ?? 0))
    .replace('{valid}', String(week.validCount ?? 0))
    .replace('{final}', formatNightMin(profile.finalTargetMin))
    .replace('{from}', from)
    .replace('{to}', to ?? from);

  return {
    kind: proposal.kind,
    from,
    to,
    chip: fill(message.chip),
    reason: fill(message.reason),
    accept: fill(ADAPTATION_ACTIONS.accept),
    reject: fill(ADAPTATION_ACTIONS.reject),
    acknowledge: ADAPTATION_ACTIONS.acknowledge,
    done: fill(COPY['adapt.diagnosticDone']),
  };
}

export function useAdaptation() {
  const decide = useAppStore((state) => state.decideWeek);
  // Isi dibekukan: begitu dijawab, minggu baru langsung dibuat dan usulan lama hilang dari store.
  const [content] = useState(() => sheetContent(useAppStore.getState()));
  const [visible, setVisible] = useState(content !== null);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    if (!answered) return;
    const timer = setTimeout(() => setVisible(false), theme.motion.confirm);
    return () => clearTimeout(timer);
  }, [answered]);

  const respond = (action: ProposalAction) => {
    if (decide(action)) setAnswered(true);
    setVisible(false);
  };

  return {
    content,
    visible,
    answered,
    options: DIAGNOSTIC_OPTIONS,
    accept: () => respond('accept'),
    reject: () => respond('reject'),
    acknowledge: () => respond('acknowledge'),
    diagnose: (answerId: string) => {
      if (decide('acknowledge', answerId)) setAnswered(true);
    },
    close: () => setVisible(false),
  };
}
