import { useState, useCallback } from 'react';

const COLORS = ['#6c63ff','#2ed573','#ff6b81','#ffa502','#1e90ff','#ff6348','#eccc68','#a29bfe'];

export function useStore() {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem('anbar_state');
    return saved ? JSON.parse(saved) : { customers: [], products: [], ownership: [], nextId: 1 };
  });

  const update = useCallback((fn) => {
    setState(prev => {
      const next = fn(structuredClone(prev));
      localStorage.setItem('anbar_state', JSON.stringify(next));
      return next;
    });
  }, []);

  const addCustomer = (name, surname) => {
    update(s => { s.customers.push({ id: s.nextId++, name, surname }); return s; });
  };

  const deleteCustomer = (id) => {
    update(s => {
      s.customers = s.customers.filter(c => c.id !== id);
      s.ownership = s.ownership.filter(o => o.customerId !== id);
      return s;
    });
  };

  const addProduct = (name, stock) => {
    update(s => { s.products.push({ id: s.nextId++, name, stock: parseInt(stock) || 0 }); return s; });
  };

  const deleteProduct = (id) => {
    update(s => {
      s.products = s.products.filter(p => p.id !== id);
      s.ownership = s.ownership.filter(o => o.productId !== id);
      return s;
    });
  };

  const changeStock = (productId, delta) => {
    update(s => {
      const p = s.products.find(x => x.id === productId);
      if (!p) return s;
      const used = s.ownership.filter(o => o.productId === productId).reduce((sum, o) => sum + o.quantity, 0);
      const avail = p.stock - used;
      if (delta < 0 && avail + delta < 0) return s;
      p.stock = Math.max(0, p.stock + delta);
      return s;
    });
  };

  const getAvailable = (productId) => {
    const p = state.products.find(x => x.id === productId);
    if (!p) return 0;
    const used = state.ownership.filter(o => o.productId === productId).reduce((s, o) => s + o.quantity, 0);
    return p.stock - used;
  };

  const addOwnership = (customerId, productId, quantity) => {
    update(s => {
      s.ownership.push({ id: s.nextId++, customerId, productId, quantity });
      return s;
    });
  };

  const deleteOwnership = (id) => {
    update(s => {
      s.ownership = s.ownership.filter(o => o.id !== id);
      return s;
    });
  };

  const changeOwnership = (id, delta) => {
    update(s => {
      const o = s.ownership.find(x => x.id === id);
      if (!o) return s;
      o.quantity = Math.max(0, o.quantity + delta);
      return s;
    });
  };

  const avatarColor = (id) => COLORS[id % COLORS.length];
  const initials = (name, surname) => ((name[0] || '') + (surname[0] || '')).toUpperCase();

  return { state, addCustomer, deleteCustomer, addProduct, deleteProduct, changeStock, getAvailable, addOwnership, deleteOwnership, changeOwnership, avatarColor, initials };
}
