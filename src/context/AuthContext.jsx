import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('erp_user')); } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem('erp_token'));

  function loginUser(userData, tokenData) {
    localStorage.setItem('erp_user', JSON.stringify(userData));
    localStorage.setItem('erp_token', tokenData);
    setUser(userData);
    setToken(tokenData);
  }

  function logoutUser() {
    localStorage.removeItem('erp_user');
    localStorage.removeItem('erp_token');
    setUser(null);
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
