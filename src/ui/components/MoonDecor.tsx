import { StyleSheet, View } from 'react-native';

import { theme } from '../theme';
import { AppIcon } from './AppIcon';

/** Bulan samar di pojok kanan atas kartu. Induknya harus `overflow: 'hidden'`. */
export function MoonDecor() {
  return (
    <View pointerEvents="none" style={styles.moon}>
      <AppIcon name="home" size={theme.space(20)} color={theme.color.chipWarm} filled />
    </View>
  );
}

const styles = StyleSheet.create({
  moon: { position: 'absolute', top: -theme.space(2), right: -theme.space(3), opacity: 0.6 },
});
