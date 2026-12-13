import { useCallback } from 'react';
import { FlatList, StyleSheet, View, type ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { useLog, type LogRow } from '@/hooks/useLog';
import { AppIcon } from '@/ui/components/AppIcon';
import { Card } from '@/ui/components/Card';
import { Chip } from '@/ui/components/Chip';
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
        contentContainerStyle={styles.content}
        ListHeaderComponent={(
          <View style={styles.block}>
            <TabHeader title={FOUNDATION_COPY.tabs.log} avatar />
            <View style={styles.titleRow}>
              <View>
                <OnboardingText variant="small">{COPY['log.kicker']}</OnboardingText>
                <OnboardingText variant="heading">{COPY['log.title']}</OnboardingText>
              </View>
              {data && <Chip label={data.range} />}
            </View>
            {data && <LogSummaryCard {...data.summary} />}
            <OnboardingText variant="heading">{COPY['log.history']}</OnboardingText>
          </View>
        )}
        ListFooterComponent={(
          <View style={styles.block}>
            <Card style={styles.note}>
              <AppIcon name="leaf" size={theme.space(6)} />
              <View style={styles.noteText}>
                <OnboardingText variant="heading">{COPY['log.card.title']}</OnboardingText>
                <OnboardingText variant="small">{COPY['log.card.body']}</OnboardingText>
              </View>
            </Card>
            <OnboardingText variant="small" style={styles.hint}>{COPY['log.tapHint']}</OnboardingText>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.color.bg },
  content: { gap: theme.space(3), padding: theme.space(4) },
  block: { gap: theme.space(4) },
  titleRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: theme.space(2) },
  note: { flexDirection: 'row', gap: theme.space(3) },
  noteText: { flex: 1, gap: theme.space(1) },
  hint: { textAlign: 'center' },
});
