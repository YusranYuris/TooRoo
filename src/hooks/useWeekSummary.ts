import { useEffect, useMemo } from 'react';
import { Share } from 'react-native';

import { RULES } from '../config/rules';
import { COPY } from '../content/copy';
import { INSIGHT_COPY } from '../content/insight';
import { INTENTIONS, UNKNOWN_INTENTION } from '../content/intentions';
import { dateRange, dayName } from '../content/log';
import { TRIGGERS } from '../content/triggers';
import { deviationPoints, triggerGroups } from '../domain/insight';
import { currentWeekLog } from '../domain/log';
import { progressReflection } from '../domain/progress';
import { formatNightMin } from '../domain/time';
import type { AppState, Band, Week } from '../domain/types';
import { weekNights } from '../domain/weekClose';
import { findTriggers, hardShare, weekStats } from '../domain/weekly';
import { useAppStore } from '../store/useAppStore';
import { useNow } from './useNow';

const BANDS: Band[] = ['low', 'mid', 'high'];

function signed(minutes: number): string {
  const sign = minutes < 0 ? '−' : minutes > 0 ? '+' : '';
  return `${sign}${Math.abs(minutes)}m`;
}

function achievement(week: Week, hits: number, valid: number, left: number) {
  const band = week.state === 'ready' ? week.band : null;
  return {
    label: COPY['ins.card.label'],
    value: COPY['ins.card.value'].replace('{hits}', String(hits)).replace('{valid}', String(valid)),
    bands: BANDS.map((key) => {
      const [range, title] = COPY[`ins.band.${key}`].split(' · ');
      return { key, range, title, active: key === band };
    }),
    message: band ? COPY[`ins.bandMsg.${band}`] : COPY['ins.running']
      .replace('{n}', String(week.index)).replace('{hits}', String(hits))
      .replace('{valid}', String(valid)).replace('{left}', String(left)),
  };
}

function tipFor(list: ReturnType<typeof weekNights>): string | null {
  const share = hardShare(list);
  if (share > RULES.HARD_TRIGGER_SHARE) return COPY['ins.tipHard'];
  const { firstTriggerId, secondTriggerId } = findTriggers(list);
  // Ajakan "kurangi 15 menit" hanya masuk akal untuk pemicu yang bisa dikendalikan.
  const top = [firstTriggerId, secondTriggerId]
    .map((id) => TRIGGERS.find((trigger) => trigger.id === id))
    .find((trigger) => trigger?.control === 'controllable');
  return top ? COPY['ins.tip'].replace('{trigger}', top.longLabel) : null;
}

function progress(weeks: Week[], nights: AppState['nights'], profile: NonNullable<AppState['profile']>) {
  const week = weeks[weeks.length - 1];
  const previous = weeks.at(-2);
  const result = progressReflection(previous, week, nights, profile);
  if (!result) return null;

  const minutes = result.avgShiftMin;
  const template = minutes < 0 ? COPY['prog.shift.earlier']
    : minutes > 0 ? INSIGHT_COPY.later : COPY['prog.shift.same'];
  const sentence = template.replace('{n}', String(Math.abs(minutes)));
  const trigger = TRIGGERS.find(({ id }) => id === result.triggerId);
  const intention = [...Object.values(INTENTIONS).flatMap((group) => [...group.options]), UNKNOWN_INTENTION]
    .find(({ id }) => id === previous?.intention?.id);

  return {
    badge: COPY['prog.badge'].replace('{sign}{n}m', signed(minutes)),
    sentence,
    intention: result.template === 'intention' && intention && trigger ? {
      quote: `"${intention.title}."`,
      result: COPY['prog.intention.result'].replace('{trigger}', trigger.label.toLowerCase())
        .replace('{prev}', String(result.prevCount)).replace('{curr}', String(result.currCount)),
    } : null,
    shareText: minutes < 0
      ? COPY['prog.shareText'].replace('{n}', String(Math.abs(minutes)))
      : INSIGHT_COPY.share.replace('{sentence}', sentence),
  };
}

export function useWeekSummary() {
  const at = useNow();
  const profile = useAppStore((state) => state.profile);
  const goal = useAppStore((state) => state.goal);
  const weeks = useAppStore((state) => state.weeks);
  const nights = useAppStore((state) => state.nights);
  const advanceWeek = useAppStore((state) => state.advanceWeek);

  useEffect(() => { advanceWeek(); }, [at, advanceWeek]);

  const summary = useMemo(() => {
    const week = weeks.at(-1);
    if (!week || !profile) return null;
    const ready = week.state === 'ready';
    const log = ready ? null : currentWeekLog({ profile, goal, weeks, nights }, at);
    const list = log ? log.entries.map(({ night }) => night) : weekNights(week, nights);
    const { validCount, hitCount } = weekStats(list);
    const left = log ? week.nightDates.filter((date) => date >= log.tonight).length : 0;
    const notice = !ready && week.nightDates.length > RULES.WEEK_LENGTH_NIGHTS ? COPY['ins.extended']
      : weeks.at(-2)?.state === 'paused' && validCount === 0 ? COPY['ins.paused'] : null;
    const points = deviationPoints(week.nightDates, list).map(({ nightDate, delta }) => ({
      key: nightDate,
      day: dayName(nightDate).slice(0, 3),
      delta,
      label: delta === null ? null : signed(delta),
      current: nightDate === log?.tonight,
    }));
    const missed = validCount - hitCount;

    return {
      ready,
      range: dateRange(week.nightDates[0], week.nightDates[week.nightDates.length - 1]),
      notice,
      achievement: achievement(week, hitCount, validCount, left),
      chart: {
        subtitle: COPY['ins.chart.sub'].replace('{target}', formatNightMin(week.targetMin)),
        points,
        accessibilityLabel: INSIGHT_COPY.chartLabel.replace('{points}', points.map(({ day, label }) => (
          INSIGHT_COPY.chartPoint.replace('{day}', day).replace('{value}', label ?? INSIGHT_COPY.chartEmpty)
        )).join(', ')),
      },
      triggers: {
        groups: triggerGroups(list).map(({ control, items, total }) => ({
          control,
          title: COPY[control === 'hard' ? 'ins.triggers.hard' : 'ins.triggers.controllable'],
          total: COPY['ins.triggers.count'].replace('{n}', String(total)),
          items: items.map(({ id, count }) => ({
            id,
            label: TRIGGERS.find((trigger) => trigger.id === id)?.longLabel ?? id,
            count,
            countLabel: COPY['ins.triggers.count'].replace('{n}', String(count)),
            share: missed > 0 ? Math.min(1, count / missed) : 0,
          })),
        })),
        tip: tipFor(list),
      },
      progress: ready ? progress(weeks, nights, profile) : null,
    };
  }, [profile, goal, weeks, nights, at]);

  const text = summary?.progress?.shareText;
  const share = () => {
    if (text) void Share.share({ message: text }).catch(() => {});
  };

  return { summary, share };
}
