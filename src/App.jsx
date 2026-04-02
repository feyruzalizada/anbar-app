import { useState } from 'react';
import { useStore } from './store';
import Customers from './components/Customers';
import Products from './components/Products';
import Ownership from './components/Ownership';
import './App.css';

const NAV = [
  {
    key: 'customers', label: 'Müştərilər',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    key: 'products', label: 'Məhsullar',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    ),
  },
  {
    key: 'ownership', label: 'Sahiblik',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
];

export default function App() {
  const [active, setActive] = useState('customers');
  const store = useStore();

  const sections = { customers: Customers, products: Products, ownership: Ownership };
  const Section = sections[active];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-title">Anbar <span>Pro</span></div>
        {NAV.map(n => (
          <button
            key={n.key}
            className={`nav-item${active === n.key ? ' active' : ''}`}
            onClick={() => setActive(n.key)}
          >
            {n.icon}
            {n.label}
          </button>
        ))}
      </aside>
      <main className="main">
        <Section store={store} />
      </main>
    </div>
  );
}
