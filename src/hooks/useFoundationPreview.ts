import { createContext, useContext } from 'react';

interface FoundationPreview {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
}

export const FoundationPreviewContext = createContext<FoundationPreview>({
  enabled: false,
  setEnabled: () => {},
});

export function useFoundationPreview() {
  return useContext(FoundationPreviewContext);
}
