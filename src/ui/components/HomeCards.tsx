import { StyleSheet } from 'react-native';

import { COPY } from '../../content/copy';
import type { HomeCard } from '../../domain/home';
import type { useTonight } from '../../hooks/useTonight';
import { Card } from './Card';
import { HomeMessageCard } from './HomeMessageCard';
import { MorningLogCard } from './MorningLogCard';
import { NightActions } from './NightActions';
import { NightCountdown } from './NightCountdown';
import { OnboardingText } from './OnboardingText';
import { TipRow } from './TipRow';

type Tonight = NonNullable<ReturnType<typeof useTonight>>;

export function HomeCards({ tonight }: { tonight: Tonight }) {
  const { log, confirm, edit, skip } = tonight.morningLog;

  function renderCard(card: HomeCard) {
    switch (card) {
      case 'log':
        return log && <MorningLogCard key={card} {...log} onConfirm={confirm} onEdit={edit} onSkip={skip} />;
      case 'weekReady':
        return <HomeMessageCard key={card} message={COPY['home.week.ready']} actionLabel={COPY['home.week.open']} onAction={tonight.openInsight} />;
      case 'countdown':
        return [
          <NightCountdown key="countdown" minutesLeft={tonight.minutesLeft} target={tonight.target} opacity={tonight.cardOpacity} />,
          <Card key="tip">
            <TipRow icon="leaf" title={COPY['home.tip2.title']} sub={COPY['home.tip2.sub']} />
          </Card>,
          <OnboardingText key="quote" variant="small" style={styles.quote}>{COPY['home.quote']}</OnboardingText>,
          <NightActions key="actions" onReady={tonight.ready} onDefer={tonight.defer} onSkip={tonight.skip} />,
        ];
      case 'rest':
        return <HomeMessageCard key={card} message={COPY['home.restful']} />;
      case 'skipped':
        return <HomeMessageCard key={card} message={COPY['home.skipped']} actionLabel={COPY['home.unskip']} onAction={tonight.unskip} />;
      case 'skippedLocked':
        return <HomeMessageCard key={card} message={COPY['home.skipped']} />;
      case 'empty':
        return <HomeMessageCard key={card} message={COPY['home.empty'].replace('{reminder}', tonight.reminderTime)} />;
      case 'targetTonight':
        return (
          <Card key={card}>
            <OnboardingText variant="heading">{COPY['home.title'].replace('{target}', tonight.target)}</OnboardingText>
            <OnboardingText variant="small">{tonight.subtitle}</OnboardingText>
          </Card>
        );
      case 'calmNote':
        return (
          <Card key={card}>
            <TipRow icon="leaf" title={COPY['home.calmNote.title']} sub={COPY['home.calmNote.body']} />
          </Card>
        );
      case 'notifOff':
        return (
          <HomeMessageCard
            key={card}
            message={COPY['home.notifOff']}
            note={tonight.permissionBlocked ? COPY['prof.notifOsOff'] : undefined}
            actionLabel={COPY['home.notifOff.cta']}
            onAction={tonight.enableNotifications}
          />
        );
    }
  }

  return <>{tonight.cards.map(renderCard)}</>;
}

const styles = StyleSheet.create({
  quote: { textAlign: 'center', fontStyle: 'italic' },
});
