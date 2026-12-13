import { useEffect, useState } from 'react';
import { Gesture } from 'react-native-gesture-handler';
import {
  cancelAnimation, Easing, ReduceMotion, useAnimatedStyle, useSharedValue, withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { theme } from '../ui/theme';

const DISMISS_DISTANCE = theme.tapTarget;
const DISMISS_VELOCITY = 600;
const TIMING = {
  duration: theme.motion.slow,
  easing: Easing.out(Easing.cubic),
  reduceMotion: ReduceMotion.System,
};

export function useBottomSheetMotion(visible: boolean, height: number, onClose: () => void, onDismiss?: () => void) {
  const [mounted, setMounted] = useState(visible);
  const offset = useSharedValue(height);
  const opacity = useSharedValue(0);
  const dismissing = useSharedValue(false);

  if (visible && !mounted) setMounted(true);

  useEffect(() => {
    if (!mounted) return;
    dismissing.set(false);
    const timing = visible ? TIMING : { ...TIMING, duration: theme.motion.quick, easing: Easing.in(Easing.cubic) };
    offset.set(withTiming(visible ? 0 : height, timing, (finished) => {
      if (finished && !visible) {
        scheduleOnRN(setMounted, false);
        if (onDismiss) scheduleOnRN(onDismiss);
      }
    }));
    opacity.set(withTiming(visible ? 1 : 0, timing));
    return () => {
      cancelAnimation(offset);
      cancelAnimation(opacity);
    };
  }, [dismissing, height, mounted, offset, onDismiss, opacity, visible]);

  const pan = Gesture.Pan()
    .enabled(visible)
    .onStart(() => {
      dismissing.set(false);
      cancelAnimation(offset);
    })
    .onUpdate((event) => offset.set(Math.max(0, event.translationY)))
    .onEnd((event) => {
      if (event.translationY > DISMISS_DISTANCE || event.velocityY > DISMISS_VELOCITY) {
        dismissing.set(true);
        scheduleOnRN(onClose);
      }
    })
    .onFinalize(() => {
      if (!dismissing.get()) offset.set(withTiming(0, TIMING));
    });

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: offset.get() }] }));
  const scrimStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));
  return { mounted, pan, sheetStyle, scrimStyle };
}
