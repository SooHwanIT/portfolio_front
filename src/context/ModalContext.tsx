import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from 'react';
import { globalLenis } from '../hooks/useLenis';

interface ModalState { activeId: string | null; }
interface ModalDispatch { open: (id: string) => void; close: () => void; }

// Split into two contexts so components that only need open/close
// don't re-render when activeId changes.
const ModalStateContext = createContext<ModalState>({ activeId: null });
const ModalDispatchContext = createContext<ModalDispatch>({ open: () => {}, close: () => {} });

export function ModalProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const open = useCallback((id: string) => {
    setActiveId(id);
    if (typeof window === 'undefined') return;
    globalLenis?.stop();
    document.body.style.overflow = 'hidden';
  }, []);

  const close = useCallback(() => {
    setActiveId(null);
    if (typeof window === 'undefined') return;
    document.body.style.overflow = '';
    globalLenis?.start();
  }, []);

  const dispatch = useMemo(() => ({ open, close }), [open, close]);

  return (
    <ModalStateContext.Provider value={{ activeId }}>
      <ModalDispatchContext.Provider value={dispatch}>
        {children}
      </ModalDispatchContext.Provider>
    </ModalStateContext.Provider>
  );
}

// Full hook — for Modal.tsx which needs activeId + close
export function useModal() {
  const { activeId } = useContext(ModalStateContext);
  const { open, close } = useContext(ModalDispatchContext);
  return { activeId, open, close };
}

// Lightweight hook for card components that only need to open modals.
// These won't re-render when activeId changes.
export function useModalDispatch() {
  return useContext(ModalDispatchContext);
}
