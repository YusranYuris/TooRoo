import type { PropsWithChildren, ReactNode } from 'react';
import {
  KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet,
  Text, View, useWindowDimensions,
} from 'react-native';
import { GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { FOUNDATION_COPY } from '../../content/foundation';
import { useBottomSheetMotion } from '../../hooks/useBottomSheetMotion';
import { theme } from '../theme';

interface BottomSheetProps extends PropsWithChildren {
  visible: boolean;
  title: string;
  icon?: ReactNode;
  onClose: () => void;
  onDismiss?: () => void;
}

export function BottomSheet({ visible, title, icon, onClose, onDismiss, children }: BottomSheetProps) {
  const { height } = useWindowDimensions();
  const { mounted, pan, sheetStyle, scrimStyle } = useBottomSheetMotion(visible, height, onClose, onDismiss);

  return (
    <Modal visible={mounted} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent>
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider style={styles.root}>
          <Animated.View style={[StyleSheet.absoluteFill, styles.scrim, scrimStyle]}>
            <Pressable
              style={StyleSheet.absoluteFill}
              accessibilityRole="button"
              accessibilityLabel={FOUNDATION_COPY.close}
              onPress={onClose}
            />
          </Animated.View>
          <KeyboardAvoidingView
            pointerEvents="box-none"
            style={styles.stage}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          >
            <Animated.View accessibilityViewIsModal onAccessibilityEscape={onClose} style={[styles.sheet, sheetStyle]}>
              <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.safeArea}>
                <GestureDetector gesture={pan}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={FOUNDATION_COPY.close}
                    onPress={onClose}
                    style={({ pressed }) => [styles.handleArea, pressed && styles.pressed]}
                  >
                    <View style={styles.handle} />
                  </Pressable>
                </GestureDetector>
                <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                  {icon && <View style={styles.icon}>{icon}</View>}
                  <Text accessibilityRole="header" style={styles.title}>{title}</Text>
                  {children}
                </ScrollView>
              </SafeAreaView>
            </Animated.View>
          </KeyboardAvoidingView>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scrim: { backgroundColor: theme.color.bg + 'CC' },
  stage: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: theme.color.surface,
    borderTopLeftRadius: theme.radius.sheet,
    borderTopRightRadius: theme.radius.sheet,
    maxHeight: '90%',
  },
  safeArea: { flexShrink: 1 },
  handleArea: { alignItems: 'center', justifyContent: 'center', minHeight: theme.tapTarget },
  handle: { width: theme.space(10), height: theme.space(1), borderRadius: theme.radius.chip, backgroundColor: theme.color.neutralBar },
  pressed: { opacity: 0.76 },
  content: { paddingHorizontal: theme.space(5), paddingBottom: theme.space(5), gap: theme.space(4) },
  icon: {
    alignSelf: 'center', alignItems: 'center', justifyContent: 'center', width: theme.tapTarget, height: theme.tapTarget,
    borderRadius: theme.radius.chip, backgroundColor: theme.color.surfaceAlt,
  },
  title: { textAlign: 'center', fontFamily: theme.font.family, color: theme.color.text, fontSize: theme.font.heading },
});
