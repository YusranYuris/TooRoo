import { useCallback } from 'react';
import { FlatList, StyleSheet, View, type ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { INSIGHT_COPY } from '@/content/insight';
import { useLog, type LogRow } from '@/hooks/useLog';
import { AppIcon } from '@/ui/components/AppIcon';
import { Card } from '@/ui/components/Card';
import { Chip } from '@/ui/components/Chip';
import { IconBadge } from '@/ui/components/IconBadge';
import { LogNightRow } from '@/ui/components/LogNightRow';
import { LogSummaryCard } from '@/ui/components/LogSummaryCard';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { TabHeader } from '@/ui/components/TabHeader';
import { theme } from '@/ui/theme';

const keyExtractor = (row: LogRow) => row.nightDate;

export default function Log() {
  const { data, openNight, confirm } = useLog();
  const renderItem = useCallback<ListRenderItem<LogRow>>(
    ({ item }) => <LogNightRow {...item} onOpen={openNight} onConfirm={confirm} />,
    [openNight, confirm],
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <FlatList
        data={data?.rows ?? []}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListEmptyComponent={<Card><OnboardingText variant="muted">{INSIGHT_COPY.empty}</OnboardingText></Card>}
        contentContainerStyle={styles.content}
        ListHeaderComponent={(
          <View style={styles.block}>
            <TabHeader title={FOUNDATION_COPY.tabs.log} avatar />
            <View style={styles.titleRow}>
              <View style={styles.titleText}>
                <OnboardingText variant="small">{COPY['log.kicker']}</OnboardingText>
                <OnboardingText variant="heading">{COPY['log.title']}</OnboardingText>
              </View>
              {data && <Chip label={data.range} icon={<AppIcon name="log" size={theme.space(4)} />} />}
            </View>
            {data && <LogSummaryCard {...data.summary} />}
            <OnboardingText variant="heading">{COPY['log.history']}</OnboardingText>
          </View>
        )}
        ListFooterComponent={(
          <View style={styles.block}>
            <Card style={styles.note}>
              <IconBadge name="leaf" />
              <View style={styles.noteText}>
                <OnboardingText variant="heading">{COPY['log.card.title']}</OnboardingText>
                <OnboardingText variant="small">{COPY['log.card.body']}</OnboardingText>
              </View>
            </Card>
            <View style={styles.hint}>
              <AppIcon name="touch" size={theme.space(4)} color={theme.color.textMuted} />
              <OnboardingText variant="small" style={styles.hintText}>{COPY['log.tapHint']}</OnboardingText>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.color.bg },
  content: { gap: theme.space(3), padding: theme.space(5) },
  titleText: { flexShrink: 1 },
  block: { gap: theme.space(4) },
  titleRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: theme.space(2) },
  note: { flexDirection: 'row', gap: theme.space(3) },
  noteText: { flex: 1, gap: theme.space(1) },
  hint: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: theme.space(2) },
  hintText: { flexShrink: 1, textAlign: 'center' },
});
