
import { createContext, useContext, useState } from 'react';
import { clientFictif } from '../data/bankData';

const BankAuthContext = createContext();

export function BankAuthProvider({ children }) {
  const [user, setUser] = useState(clientFictif);

  const logout = () => setUser(null);
  const login = () => setUser(clientFictif);

  return (
    <BankAuthContext.Provider value={{ user, login, logout }}>
      {children}
    </BankAuthContext.Provider>
  );
}

export const useBankAuth = () => useContext(BankAuthContext);
