import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Register() {
  const { register } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('User');
  const [message, setMessage] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await register({ name, email, password, role });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  return (
    <section className="page auth">
      <h1>Register</h1>
      {message && <div className={message.type === 'error' ? 'error' : 'success'}>{message.text}</div>}
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option>User</option>
          <option>Admin</option>
        </select>
        <div className="buttons">
          <button className="btn" type="submit">Register</button>
        </div>
      </form>
    </section>
  );
}
