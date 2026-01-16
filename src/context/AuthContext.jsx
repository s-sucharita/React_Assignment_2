import React, { createContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

const AUTH_KEY = 'app_auth';
const USERS_KEY = 'app_users';

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    else localStorage.removeItem(AUTH_KEY);
  }, [user]);

  const register = ({ name, email, password, role }) => {
    const raw = localStorage.getItem(USERS_KEY);
    const users = raw ? JSON.parse(raw) : [];
    const exists = users.find(u => u.email === email);
    if (exists) {
      throw new Error('Email already registered');
    }
    const newUser = { id: Date.now(), name, email, password, role };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    // Auto-login after register
    const publicUser = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
    setUser(publicUser);
    // redirect
    if (role === 'Admin') navigate('/admin-panel');
    else navigate('/user-panel');
    return publicUser;
  };

  const login = ({ email, password }) => {
    const raw = localStorage.getItem(USERS_KEY);
    const users = raw ? JSON.parse(raw) : [];
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('Invalid credentials');
    const publicUser = { id: found.id, name: found.name, email: found.email, role: found.role };
    setUser(publicUser);
    if (publicUser.role === 'Admin') navigate('/admin-panel');
    else navigate('/user-panel');
    return publicUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
