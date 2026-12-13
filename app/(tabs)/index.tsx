import { FOUNDATION_COPY } from '@/content/foundation';
import { useTonight } from '@/hooks/useTonight';
import { HomeCards } from '@/ui/components/HomeCards';
import { HomeHeader } from '@/ui/components/HomeHeader';
import { MorningHeader } from '@/ui/components/MorningHeader';
import { MorningSheet } from '@/ui/components/MorningSheet';
import { NotificationDeferSheet } from '@/ui/components/NotificationDeferSheet';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { TabHeader } from '@/ui/components/TabHeader';

export default function Home() {
  const tonight = useTonight();

  return (
    <>
      <ScreenContainer edges={['top', 'left', 'right']}>
        <TabHeader title={FOUNDATION_COPY.tabs.home} avatar />
        {tonight && (
          <>
            {tonight.morning ? <MorningHeader dateLabel={tonight.dateLabel} /> : (
              <HomeHeader
                dateLabel={tonight.dateLabel}
                nightMode={tonight.nightMode}
                target={tonight.target}
                subtitle={tonight.subtitle}
              />
            )}
            <HomeCards tonight={tonight} />
          </>
        )}
      </ScreenContainer>
      {tonight && <MorningSheet morning={tonight.morningLog} />}
      <NotificationDeferSheet />
    </>
  );
}
