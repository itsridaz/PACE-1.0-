import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';

// Authentication through Supabase Auth. The session is saved on the device.
const AuthContext = createContext(null);

const toUser = (u) => {
  const name = u.user_metadata?.name || u.email.split('@')[0];
  return { id: u.id, name, email: u.email, firstName: name.trim().split(' ')[0], tagline: 'Turning intentions into action, one start at a time.' };
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => setUser(data.session ? toUser(data.session.user) : null))
      .finally(() => setLoading(false));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session ? toUser(session.user) : null));
    return () => data.subscription.unsubscribe();
  }, []);

  const signIn = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    if (error) return { ok: false, message: error.message };
    setUser(toUser(data.user));
    return { ok: true };
  }, []);

  const signUp = useCallback(async ({ name, email, password }) => {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: { data: { name: name.trim() } },
    });
    if (error) return { ok: false, message: error.message };
    if (!data.session) return { ok: false, message: 'Account created. Confirm your email, then sign in.' };
    setUser(toUser(data.user));
    return { ok: true };
  }, []);

  const signOut = useCallback(() => supabase.auth.signOut({ scope: 'local' }), []);

  const value = useMemo(() => ({ user, loading, signIn, signUp, signOut }), [user, loading, signIn, signUp, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
