import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';

const PRODUCTS_KEY = 'products';

export default function UserPanel() {
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem(PRODUCTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [message, setMessage] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    // reload products if changed externally
    const onStorage = (e) => {
      if (e.key === PRODUCTS_KEY) {
        setProducts(e.newValue ? JSON.parse(e.newValue) : []);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const onAddToCart = (p, qtyInput) => {
    const qty = Number(qtyInput) || 1;
    if (qty <= 0) {
      setMessage({ type: 'error', text: 'Quantity must be at least 1' });
      return;
    }
    if (qty > p.stock) {
      setMessage({ type: 'error', text: 'Cannot add more than available stock' });
      return;
    }
    try {
      dispatch(addItem({ productId: p.id, name: p.name, price: p.price, quantity: qty, stock: p.stock }));
      setMessage({ type: 'success', text: 'Added to cart' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  return (
    <section className="page user-panel">
      <h1>Products</h1>
      {message && <div className={message.type === 'error' ? 'error' : 'success'}>{message.text}</div>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {products.map(p => (
          <li key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: 8, background: '#f8fafc', borderRadius: 8, marginBottom: 8 }}>
            <div>
              <strong>{p.name}</strong>
              <div className="muted">${p.price} • Stock: {p.stock}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input defaultValue={1} min={1} type="number" style={{ width: 64, padding: 6, borderRadius: 6 }} id={`qty-${p.id}`} />
              <button className="btn" onClick={() => onAddToCart(p, document.getElementById(`qty-${p.id}`).value)}>Add</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
