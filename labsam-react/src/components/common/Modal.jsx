import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useModalStack } from '../../context/ModalStackContext';

export default function Modal({ open, onClose, title, children, footer, width = 480 }) {
  const { push, pop } = useModalStack();

  useEffect(() => {
    if (!open) return;
    push();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      pop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="ui-modal-backdrop" onMouseDown={onClose}>
      <div
        className="ui-modal-panel"
        style={{ maxWidth: width }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="ui-modal-header">
          <h3>{title}</h3>
          <button className="ui-modal-close" onClick={onClose} aria-label="Fermer" title="Fermer">
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
        <div className="ui-modal-body">{children}</div>
        {footer && <div className="ui-modal-footer">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}
