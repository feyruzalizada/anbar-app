import { useState } from 'react';
import Modal, { ConfirmModal } from './Modal';

export default function Ownership({ store }) {
  const { state, addOwnership, deleteOwnership, changeOwnership, getAvailable, avatarColor, initials } = store;
  const [showAdd, setShowAdd] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm] = useState({ customerId: '', productId: '', quantity: '' });

  const selectedProductAvail = form.productId ? getAvailable(parseInt(form.productId)) : null;

  const handleAdd = () => {
    const cid = parseInt(form.customerId);
    const pid = parseInt(form.productId);
    const qty = parseInt(form.quantity);
    if (!cid || !pid || !qty || qty < 1) return;
    const avail = getAvailable(pid);
    if (qty > avail) { alert(`Yalnız ${avail} ədəd mövcuddur!`); return; }
    addOwnership(cid, pid, qty);
    setForm({ customerId: '', productId: '', quantity: '' });
    setShowAdd(false);
  };

  const totalQty = state.ownership.reduce((s, o) => s + o.quantity, 0);

  const openAdd = () => {
    if (!state.customers.length || !state.products.length) {
      alert('Əvvəlcə ən azı bir müştəri və bir məhsul əlavə edin!');
      return;
    }
    setForm({
      customerId: state.customers[0].id.toString(),
      productId: state.products[0].id.toString(),
      quantity: '',
    });
    setShowAdd(true);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Sahiblik</div>
          <div className="page-subtitle">Müştərilərin məhsul sahiblikləri</div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          <PlusIcon /> Sahiblik Əlavə Et
        </button>
      </div>

      <div className="stats-row">
        <StatCard value={state.ownership.length} label="Sahiblik qeydi" />
        <StatCard value={totalQty} label="Ümumi miqdar" />
        <StatCard value={state.customers.length} label="Müştəri" />
        <StatCard value={state.products.length} label="Məhsul növü" />
      </div>

      <div className="card">
        <table>
          <thead>
            <tr><th>Müştəri</th><th>Məhsul</th><th>Miqdar</th><th>Miqdar Dəyiş</th><th>Əməliyyat</th></tr>
          </thead>
          <tbody>
            {state.ownership.map(o => {
              const c = state.customers.find(x => x.id === o.customerId);
              const p = state.products.find(x => x.id === o.productId);
              if (!c || !p) return null;
              return (
                <tr key={o.id}>
                  <td>
                    <div className="name-cell">
                      <div className="avatar avatar-sm" style={{ background: avatarColor(c.id) }}>
                        {initials(c.name, c.surname)}
                      </div>
                      {c.name} {c.surname}
                    </div>
                  </td>
                  <td><strong>{p.name}</strong></td>
                  <td><span className="badge badge-blue qty-badge">{o.quantity}</span></td>
                  <td>
                    <div className="qty-control">
                      <button className="btn btn-sm btn-dec" onClick={() => changeOwnership(o.id, -1)}>−</button>
                      <span className="qty-val">{o.quantity}</span>
                      <button className="btn btn-sm btn-inc" onClick={() => changeOwnership(o.id, 1)}>+</button>
                    </div>
                  </td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => setConfirmId(o.id)}>Sil</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {state.ownership.length === 0 && (
          <div className="empty-state">
            <ChartIcon />
            <p>Hələ sahiblik qeydiyyatı yoxdur</p>
          </div>
        )}
      </div>

      {showAdd && (
        <Modal title="Sahiblik Əlavə Et" onClose={() => setShowAdd(false)} onConfirm={handleAdd} confirmText="Əlavə Et">
          <div className="form-group">
            <label>Müştəri</label>
            <select value={form.customerId} onChange={e => setForm(f => ({ ...f, customerId: e.target.value }))}>
              {state.customers.map(c => (
                <option key={c.id} value={c.id}>{c.name} {c.surname}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Məhsul</label>
            <select value={form.productId} onChange={e => setForm(f => ({ ...f, productId: e.target.value }))}>
              {state.products.map(p => (
                <option key={p.id} value={p.id}>{p.name} (mövcud: {getAvailable(p.id)})</option>
              ))}
            </select>
          </div>
          {selectedProductAvail !== null && (
            <div className="info-bar">Mövcud stok: {selectedProductAvail}</div>
          )}
          <div className="form-group">
            <label>Miqdar</label>
            <input
              autoFocus
              type="number"
              placeholder="0"
              min="1"
              value={form.quantity}
              onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
            />
          </div>
        </Modal>
      )}

      {confirmId && (
        <ConfirmModal
          message="Bu sahiblik qeydi silinsin?"
          onClose={() => setConfirmId(null)}
          onConfirm={() => { deleteOwnership(confirmId); setConfirmId(null); }}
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

function StatCard({ value, label }) {
  return (
    <div className="stat-card">
      <div className="stat-val">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function ChartIcon() {
  return (
    <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  );
}
