import { useState } from 'react';

import { COPY } from '../../content/copy';
import type { MorningSheetContent, useMorningLog } from '../../hooks/useMorningLog';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { BottomSheet } from './BottomSheet';
import { LogTimeEditor } from './LogTimeEditor';
import { TriggerPicker } from './TriggerPicker';

// Satu Modal untuk "Ubah" dan pemicu, supaya iOS tidak perlu menumpuk dua Modal.
export function MorningSheet({ morning }: { morning: ReturnType<typeof useMorningLog> }) {
  const { sheet } = morning;
  const [shown, setShown] = useState<MorningSheetContent | null>(sheet);
  // Isi terakhir dipertahankan selama animasi menutup.
  if (sheet && (sheet.kind !== shown?.kind || sheet.nightDate !== shown.nightDate)) setShown(sheet);

  return (
    <BottomSheet
      visible={sheet !== null}
      title={shown?.kind === 'edit' ? COPY['home.log.edit'] : COPY['trigger.title']}
      icon={<AppIcon name="home" size={theme.space(6)} />}
      onClose={morning.close}
    >
      {shown?.kind === 'edit' && (
        <LogTimeEditor
          key={shown.nightDate}
          initialMin={shown.initialMin}
          onSave={(actualMin) => morning.saveTime(shown.nightDate, actualMin)}
        />
      )}
      {shown?.kind === 'trigger' && (
        <TriggerPicker
          key={shown.nightDate}
          onSave={(triggerId, note) => morning.saveTrigger(shown.nightDate, triggerId, note)}
          onSkip={() => morning.skipTrigger(shown.nightDate)}
        />
      )}
    </BottomSheet>
  );
}
