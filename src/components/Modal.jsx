import { useEffect } from 'react';

export default function Modal({ title, onClose, onConfirm, confirmText = 'Təsdiq', children }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h2>{title}</h2>
        {children}
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Ləğv et</button>
          <button className="btn btn-primary" onClick={onConfirm}>{confirmText}</button>
        </div>
      </div>
    </div>
  );
}

export function ConfirmModal({ message, onClose, onConfirm }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ width: 340 }}>
        <h2>Silmək istəyirsiniz?</h2>
        <p style={{ color: '#888', fontSize: 14, marginTop: 8 }}>{message}</p>
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Xeyr</button>
          <button className="btn btn-danger" onClick={onConfirm}>Bəli, Sil</button>
        </div>
      </div>
    </div>
  );
}
