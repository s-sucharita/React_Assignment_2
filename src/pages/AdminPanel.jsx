import React, { useEffect, useState } from 'react';

const PRODUCTS_KEY = 'products';

export default function AdminPanel() {
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem(PRODUCTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [message, setMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  }, [products]);

  const onAdd = (e) => {
    e.preventDefault();
    if (!name || !price || !stock) {
      setMessage({ type: 'error', text: 'All fields required' });
      return;
    }
    const p = { id: Date.now(), name, price: Number(price), stock: Number(stock) };
    setProducts(prev => [p, ...prev]);
    setName(''); setPrice(''); setStock('');
    setMessage({ type: 'success', text: 'Product added' });
  };

  const remove = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <section className="page admin-panel">
      <h1>Admin Panel</h1>
      {message && <div className={message.type === 'error' ? 'error' : 'success'}>{message.text}</div>}
      <form onSubmit={onAdd} style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
        <input placeholder="Product name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} type="number" />
        <input placeholder="Stock" value={stock} onChange={e=>setStock(e.target.value)} type="number" />
        <div className="buttons">
          <button className="btn" type="submit">Add Product</button>
        </div>
      </form>

      <h2 style={{ marginTop: 18 }}>Products</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {products.map(p => (
          <li key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: 8, background: '#f3f4f6', borderRadius: 8, marginBottom: 8 }}>
            <div>
              <strong>{p.name}</strong>
              <div className="muted">${p.price} • Stock: {p.stock}</div>
            </div>
            <div className="buttons">
              <button className="btn btn-secondary" onClick={() => remove(p.id)}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
