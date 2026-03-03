import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user-role');
    return savedUser ? { role: savedUser } : null;
  });

  const login = (role) => {
    localStorage.setItem('user-role', role);
    setUser({ role });
  };

  const logout = () => {
    localStorage.removeItem('user-role');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
