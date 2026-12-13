import { Alert } from 'react-native';

import { COPY } from '../content/copy';
import { useAppStore } from '../store/useAppStore';

/** Dialog konfirmasi "Hapus Semua Data", dipakai Profil dan Mode Demo. */
export function useDeleteData() {
  const deleteAllData = useAppStore((state) => state.deleteAllData);

  return () => {
    // Tanpa gaya `destructive`: aplikasi tidak memakai warna merah peringatan.
    Alert.alert(COPY['prof.delete'], COPY['prof.deleteConfirm'], [
      { text: COPY['prof.deleteNo'], style: 'cancel' },
      { text: COPY['prof.deleteYes'], onPress: () => { void deleteAllData().catch(() => {}); } },
    ]);
  };
}
