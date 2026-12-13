import { StyleSheet } from 'react-native';

import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { useTonight } from '@/hooks/useTonight';
import { Card } from '@/ui/components/Card';
import { HomeHeader } from '@/ui/components/HomeHeader';
import { HomeMessageCard } from '@/ui/components/HomeMessageCard';
import { NightActions } from '@/ui/components/NightActions';
import { NightCountdown } from '@/ui/components/NightCountdown';
import { NotificationDeferSheet } from '@/ui/components/NotificationDeferSheet';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { TabHeader } from '@/ui/components/TabHeader';
import { TipRow } from '@/ui/components/TipRow';

export default function Home() {
  const tonight = useTonight();

  return (
    <>
      <ScreenContainer edges={['top', 'left', 'right']}>
        <TabHeader title={FOUNDATION_COPY.tabs.home} avatar />
        {tonight && (
          <>
            <HomeHeader
              dateLabel={tonight.dateLabel}
              nightMode={tonight.nightMode}
              target={tonight.target}
              subtitle={tonight.subtitle}
            />
            {tonight.phase === 'countdown' && (
              <>
                <NightCountdown minutesLeft={tonight.minutesLeft} target={tonight.target} opacity={tonight.cardOpacity} />
                <Card>
                  <TipRow icon="leaf" title={COPY['home.tip2.title']} sub={COPY['home.tip2.sub']} />
                </Card>
                <OnboardingText variant="small" style={styles.quote}>{COPY['home.quote']}</OnboardingText>
                <NightActions onReady={tonight.ready} onDefer={tonight.defer} onSkip={tonight.skip} />
              </>
            )}
            {tonight.phase === 'rest' && <HomeMessageCard message={COPY['home.restful']} />}
            {tonight.phase === 'skipped' && (
              <HomeMessageCard message={COPY['home.skipped']} actionLabel={COPY['home.unskip']} onAction={tonight.unskip} />
            )}
            {tonight.phase === 'skippedLocked' && <HomeMessageCard message={COPY['home.skipped']} />}
            {tonight.phase === 'idle' && tonight.notificationsEnabled && (
              <HomeMessageCard message={COPY['home.empty'].replace('{reminder}', tonight.reminderTime)} />
            )}
            {!tonight.notificationsEnabled && (
              <HomeMessageCard
                message={COPY['home.notifOff']}
                note={tonight.permissionBlocked ? COPY['prof.notifOsOff'] : undefined}
                actionLabel={COPY['home.notifOff.cta']}
                onAction={tonight.enableNotifications}
              />
            )}
          </>
        )}
      </ScreenContainer>
      <NotificationDeferSheet />
    </>
  );
}

const styles = StyleSheet.create({
  quote: { textAlign: 'center', fontStyle: 'italic' },
});
