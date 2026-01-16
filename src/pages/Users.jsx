import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { users as mockUsers } from '../data/users';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchUsers = async () => {
      try {
        setLoading(true);
     
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUsers(mockUsers);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); 

  if (loading) {
    return (
      <section className="page users">
        <h1>Users</h1>
        <p>Loading users...</p>
      </section>
    );
  }

  return (
    <section className="page users">
      <h1>Users</h1>
      <p>Click a user to view detailed information.</p>

      <ul className="user-list">
        {users.map((u) => (
          <li key={u.id} className="user-item">
            <div>
              <strong>{u.name}</strong>
              <div className="muted">{u.email}</div>
            </div>
            <Link to={`/users/${u.id}`} className="inline-link">
              View
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}