import { createContext, useContext, useState, type ReactNode } from 'react';
import { globalLenis } from '../hooks/useLenis';

interface ModalContextValue {
  activeId: string | null;
  open: (id: string) => void;
  close: () => void;
}

const ModalContext = createContext<ModalContextValue>({
  activeId: null,
  open: () => {},
  close: () => {},
});

export function ModalProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  function open(id: string) {
    setActiveId(id);
    if (typeof window === 'undefined') return;
    globalLenis?.stop();
    document.body.style.overflow = 'hidden';
  }

  function close() {
    setActiveId(null);
    if (typeof window === 'undefined') return;
    document.body.style.overflow = '';
    globalLenis?.start();
  }

  return (
    <ModalContext.Provider value={{ activeId, open, close }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  return useContext(ModalContext);
}
