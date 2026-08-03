import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (message, type = 'info') => {
      idRef.current += 1;
      const id = idRef.current;
      setToasts((list) => [...list, { id, message, type }]);
      window.setTimeout(() => dismiss(id), 4000);
    },
    [dismiss]
  );

  const toast = useMemoToastApi(push);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`} onClick={() => dismiss(t.id)}>
            <i className={`fa-solid ${iconFor(t.type)}`} aria-hidden="true"></i>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function iconFor(type) {
  switch (type) {
    case 'success':
      return 'fa-circle-check';
    case 'error':
      return 'fa-circle-exclamation';
    case 'warning':
      return 'fa-triangle-exclamation';
    default:
      return 'fa-circle-info';
  }
}

function useMemoToastApi(push) {
  return {
    success: (msg) => push(msg, 'success'),
    error: (msg) => push(msg, 'error'),
    warning: (msg) => push(msg, 'warning'),
    info: (msg) => push(msg, 'info'),
  };
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast doit être utilisé à l’intérieur de <ToastProvider>');
  return ctx;
}
