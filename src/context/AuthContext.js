import React, { createContext, useState, useEffect } from 'react';
import { auth } from '../services/firebase';

export const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(u => {
      setUser(u);
      if (initializing) setInitializing(false);
    });
    return unsubscribe;
  }, []);

  const signIn = async (email, password) => {
    return auth.signInWithEmailAndPassword(email, password);
  };

  const signUp = async (email, password) => {
    return auth.createUserWithEmailAndPassword(email, password);
  };

  const signOut = async () => {
    return auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, initializing, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
