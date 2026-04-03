import { useState } from 'react';
import Modal, { ConfirmModal } from './Modal';

export default function Customers({ store }) {
  const { state, addCustomer, deleteCustomer, avatarColor, initials } = store;
  const [showAdd, setShowAdd] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm] = useState({ name: '', surname: '' });

  const handleAdd = () => {
    if (!form.name.trim() || !form.surname.trim()) return;
    addCustomer(form.name.trim(), form.surname.trim());
    setForm({ name: '', surname: '' });
    setShowAdd(false);
  };

  const confirmCustomer = state.customers.find(c => c.id === confirmId);

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Müştərilər</div>
          <div className="page-subtitle">Bütün müştərilərin siyahısı</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
          <PlusIcon /> Müştəri Əlavə Et
        </button>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr><th>#</th><th>Ad Soyad</th><th>Sahiblik</th><th>Əməliyyat</th></tr>
          </thead>
          <tbody>
            {state.customers.map((c, i) => {
              const owned = state.ownership.filter(o => o.customerId === c.id).length;
              return (
                <tr key={c.id}>
                  <td className="idx">{i + 1}</td>
                  <td>
                    <div className="name-cell">
                      <div className="avatar" style={{ background: avatarColor(c.id) }}>
                        {initials(c.name, c.surname)}
                      </div>
                      {c.name} {c.surname}
                    </div>
                  </td>
                  <td><span className="badge badge-blue">{owned} məhsul</span></td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => setConfirmId(c.id)}>Sil</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {state.customers.length === 0 && (
          <div className="empty-state">
            <UsersIcon />
            <p>Hələ müştəri əlavə edilməyib</p>
          </div>
        )}
      </div>

      {showAdd && (
        <Modal title="Yeni Müştəri" onClose={() => setShowAdd(false)} onConfirm={handleAdd} confirmText="Əlavə Et">
          <div className="form-group">
            <label>Ad</label>
            <input
              autoFocus
              type="text"
              placeholder="Adı daxil edin"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
            />
          </div>
          <div className="form-group">
            <label>Soyad</label>
            <input
              type="text"
              placeholder="Soyadı daxil edin"
              value={form.surname}
              onChange={e => setForm(f => ({ ...f, surname: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
            />
          </div>
        </Modal>
      )}

      {confirmId && confirmCustomer && (
        <ConfirmModal
          message={`${confirmCustomer.name} ${confirmCustomer.surname} silinsin? Bütün sahiblik qeydləri də silinəcək.`}
          onClose={() => setConfirmId(null)}
          onConfirm={() => { deleteCustomer(confirmId); setConfirmId(null); }}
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

function UsersIcon() {
  return (
    <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    </svg>
  );
}
