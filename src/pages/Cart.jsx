import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateQuantity, removeItem, clearCart } from '../store/cartSlice';

export default function Cart() {
  const cart = useSelector(s => s.cart);
  const dispatch = useDispatch();

  const total = cart.items.reduce((sum, it) => sum + it.price * it.quantity, 0);

  return (
    <section className="page cart">
      <h1>Your Cart</h1>
      {cart.items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cart.items.map(i => (
              <li key={i.productId} style={{ display: 'flex', justifyContent: 'space-between', padding: 8, background: '#fff', borderRadius: 8, marginBottom: 8 }}>
                <div>
                  <strong>{i.name}</strong>
                  <div className="muted">${i.price} each</div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input type="number" value={i.quantity} min={1} onChange={e => dispatch(updateQuantity({ productId: i.productId, quantity: Number(e.target.value) }))} style={{ width: 72 }} />
                  <div>${(i.price * i.quantity).toFixed(2)}</div>
                  <button className="btn btn-secondary" onClick={() => dispatch(removeItem({ productId: i.productId }))}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
            <div>
              <strong>Total:</strong> ${total.toFixed(2)}
            </div>
            <div className="buttons">
              <button className="btn btn-secondary" onClick={() => dispatch(clearCart())}>Clear</button>
              <button className="btn">Checkout</button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
