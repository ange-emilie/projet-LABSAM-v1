import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { db } from '../data/db';

const AuthContext = createContext(null);
const SESSION_KEY = 'labsam:sessionUserId';

function getStoredSession() {
  return window.localStorage.getItem(SESSION_KEY) || window.sessionStorage.getItem(SESSION_KEY);
}

export function AuthProvider({ children }) {
  const [userId, setUserId] = useState(() => getStoredSession());
  const [user, setUser] = useState(() => {
    const id = getStoredSession();
    return id ? db.findUserById(id) || null : null;
  });

  // Garde la donnée utilisateur synchronisée si elle change (ex: profil édité)
  const refreshUser = useCallback(() => {
    if (userId) setUser(db.findUserById(userId) || null);
  }, [userId]);

  useEffect(() => {
    refreshUser();
  }, [userId, refreshUser]);

  /**
   * @param {string} email
   * @param {string} password
   * @param {string} role - rôle sélectionné dans le formulaire
   * @param {boolean} remember
   */
  const login = useCallback((email, password, role, remember) => {
    const found = db.findUserByEmail(email);
    if (!found) {
      throw new Error("Aucun compte n'est associé à cet email.");
    }
    if (found.password !== password) {
      throw new Error('Mot de passe incorrect.');
    }
    if (found.role !== role) {
      throw new Error("Le rôle sélectionné ne correspond pas à ce compte.");
    }
    if (found.statut !== 'actif') {
      throw new Error('Ce compte a été désactivé. Contactez un administrateur.');
    }
    const store = remember ? window.localStorage : window.sessionStorage;
    store.setItem(SESSION_KEY, found.id);
    db.updateUser(found.id, { dernierAcces: new Date().toISOString() });
    setUserId(found.id);
    setUser(db.findUserById(found.id));
    return found;
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(SESSION_KEY);
    window.sessionStorage.removeItem(SESSION_KEY);
    setUserId(null);
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    (patch) => {
      if (!user) return;
      const updated = db.updateUser(user.id, patch);
      setUser(updated);
      return updated;
    },
    [user]
  );

  const changePassword = useCallback(
    (currentPassword, newPassword) => {
      if (!user) throw new Error('Non authentifié.');
      if (user.password !== currentPassword) {
        throw new Error('Le mot de passe actuel est incorrect.');
      }
      const updated = db.updateUser(user.id, { password: newPassword, mustChangePassword: false });
      setUser(updated);
      return updated;
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      logout,
      updateProfile,
      changePassword,
      refreshUser,
    }),
    [user, login, logout, updateProfile, changePassword, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé à l’intérieur de <AuthProvider>');
  return ctx;
}
