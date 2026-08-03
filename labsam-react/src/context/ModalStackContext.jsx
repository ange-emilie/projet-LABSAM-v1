import { createContext, useCallback, useContext, useRef } from 'react';

const ModalStackContext = createContext(null);

function applyState(count) {
  const root = document.getElementById('root');
  if (count > 0) {
    root?.classList.add('app-blurred');
    document.body.style.overflow = 'hidden';
  } else {
    root?.classList.remove('app-blurred');
    document.body.style.overflow = '';
  }
}

export function ModalStackProvider({ children }) {
  const countRef = useRef(0);

  const push = useCallback(() => {
    countRef.current += 1;
    applyState(countRef.current);
  }, []);

  const pop = useCallback(() => {
    countRef.current = Math.max(0, countRef.current - 1);
    applyState(countRef.current);
  }, []);

  return <ModalStackContext.Provider value={{ push, pop }}>{children}</ModalStackContext.Provider>;
}

export function useModalStack() {
  const ctx = useContext(ModalStackContext);
  if (!ctx) throw new Error('useModalStack doit être utilisé à l’intérieur de <ModalStackProvider>');
  return ctx;
}
