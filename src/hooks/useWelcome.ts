import { useRef, useState } from 'react';

import { requestNotificationPermission } from '../notifications/setup';
import { useAppStore } from '../store/useAppStore';

export function useWelcome() {
  const beginAssessment = useAppStore((state) => state.beginAssessment);
  const [pending, setPending] = useState(false);
  const requesting = useRef(false);

  const allow = () => {
    if (requesting.current) return;
    requesting.current = true;
    setPending(true);
    void requestNotificationPermission()
      .then((result) => beginAssessment(result === 'granted'), () => beginAssessment(false))
      .finally(() => {
        requesting.current = false;
        setPending(false);
      });
  };

  return { allow, skip: () => beginAssessment(false), pending };
}
