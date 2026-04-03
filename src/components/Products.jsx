import { useState } from 'react';
import Modal, { ConfirmModal } from './Modal';

export default function Products({ store }) {
  const { state, addProduct, deleteProduct, changeStock, getAvailable } = store;
  const [showAdd, setShowAdd] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm] = useState({ name: '', stock: '' });

  const handleAdd = () => {
    if (!form.name.trim()) return;
    addProduct(form.name.trim(), form.stock);
    setForm({ name: '', stock: '' });
    setShowAdd(false);
  };

  const confirmProduct = state.products.find(p => p.id === confirmId);

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Məhsullar</div>
          <div className="page-subtitle">Anbar stoku və məhsul idarəetməsi</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
          <PlusIcon /> Məhsul Əlavə Et
        </button>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr><th>#</th><th>Məhsul Adı</th><th>Ümumi Stok</th><th>Mövcud</th><th>Stok Dəyiş</th><th>Əməliyyat</th></tr>
          </thead>
          <tbody>
            {state.products.map((p, i) => {
              const avail = getAvailable(p.id);
              const pct = p.stock > 0 ? Math.max(0, avail / p.stock * 100) : 0;
              const badgeClass = avail === 0 ? 'badge-red' : avail < p.stock * 0.25 ? 'badge-orange' : 'badge-green';
              const barColor = avail === 0 ? '#ff4757' : avail < p.stock * 0.25 ? '#ffa502' : '#2ed573';
              return (
                <tr key={p.id}>
                  <td className="idx">{i + 1}</td>
                  <td><strong>{p.name}</strong></td>
                  <td><span className="badge badge-blue">{p.stock}</span></td>
                  <td>
                    <span className={`badge ${badgeClass}`}>{avail}</span>
                    <div className="stock-bar">
                      <div className="stock-fill" style={{ width: `${pct}%`, background: barColor }} />
                    </div>
                  </td>
                  <td>
                    <div className="qty-control">
                      <button className="btn btn-sm btn-dec" onClick={() => changeStock(p.id, -1)}>−</button>
                      <button className="btn btn-sm btn-inc" onClick={() => changeStock(p.id, 1)}>+</button>
                    </div>
                  </td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => setConfirmId(p.id)}>Sil</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {state.products.length === 0 && (
          <div className="empty-state">
            <BoxIcon />
            <p>Hələ məhsul əlavə edilməyib</p>
          </div>
        )}
      </div>

      {showAdd && (
        <Modal title="Yeni Məhsul" onClose={() => setShowAdd(false)} onConfirm={handleAdd} confirmText="Əlavə Et">
          <div className="form-group">
            <label>Məhsul Adı</label>
            <input
              autoFocus
              type="text"
              placeholder="Məhsul adını daxil edin"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
            />
          </div>
          <div className="form-group">
            <label>Başlanğıc Stok</label>
            <input
              type="number"
              placeholder="0"
              min="0"
              value={form.stock}
              onChange={e => setForm(f => ({ ...f, stock: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
            />
          </div>
        </Modal>
      )}

      {confirmId && confirmProduct && (
        <ConfirmModal
          message={`"${confirmProduct.name}" məhsulu silinsin? Bütün sahiblik qeydləri də silinəcək.`}
          onClose={() => setConfirmId(null)}
          onConfirm={() => { deleteProduct(confirmId); setConfirmId(null); }}
        />
      )}
    </>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  );
}
