import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { theme } from '../theme';

interface ScreenContainerProps extends PropsWithChildren {
  scroll?: boolean;
  edges?: readonly Edge[];
}

export function ScreenContainer({ children, scroll = true, edges }: ScreenContainerProps) {
  return (
    <SafeAreaView edges={edges} style={styles.screen}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={styles.content}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.color.bg },
  content: { flexGrow: 1, gap: theme.space(4), padding: theme.space(4) },
});
