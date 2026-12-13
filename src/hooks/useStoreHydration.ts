import { useEffect, useState } from 'react';

import { appStoreReady } from '../store/useAppStore';

export function useStoreHydration(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const finish = () => { if (active) setReady(true); };
    void appStoreReady.then(finish, finish);
    return () => { active = false; };
  }, []);

  return ready;
}
