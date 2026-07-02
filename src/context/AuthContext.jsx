import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { STORAGE_KEYS } from '../utils/storageKeys';
import { getItem, setItem } from '../utils/localStorage';

const AuthContext = createContext(undefined);

/**
 * Mock authentication backed entirely by localStorage.
 * - "users" is the registered account list (from Sign Up).
 * - "currentUser" is the active session (from Sign In).
 * There is no real backend — this is intentional per project spec.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session on first mount.
  useEffect(() => {
    const timer = setTimeout(() => {
      const existing = getItem(STORAGE_KEYS.CURRENT_USER, null);
      setUser(existing);
      setIsLoading(false);
    }, 400); // small delay so the loading state is actually visible
    return () => clearTimeout(timer);
  }, []);

  const signUp = useCallback(({ name, email, password }) => {
    const users = getItem(STORAGE_KEYS.USERS, []);
    const alreadyExists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (alreadyExists) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    const newUser = { id: `user-${Date.now()}`, name, email, password };
    setItem(STORAGE_KEYS.USERS, [...users, newUser]);
    return { success: true };
  }, []);

  const signIn = useCallback(({ email, password }) => {
    const users = getItem(STORAGE_KEYS.USERS, []);
    const match = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!match) {
      return { success: false, message: 'Invalid email or password.' };
    }
    const sessionUser = { id: match.id, name: match.name, email: match.email };
    setItem(STORAGE_KEYS.CURRENT_USER, sessionUser);
    setUser(sessionUser);
    return { success: true };
  }, []);

  const signOut = useCallback(() => {
    setItem(STORAGE_KEYS.CURRENT_USER, null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      signUp,
      signIn,
      signOut,
    }),
    [user, isLoading, signUp, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
