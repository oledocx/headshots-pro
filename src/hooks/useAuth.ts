/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from "@/integrations/supabase/client";


type OAuthProvider = 'google' | 'facebook';

type AuthResult = Promise<{ error: AuthError | null }>;

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;

  signUp: (email: string, password: string, fullName: string) => AuthResult;
  signIn: (email: string, password: string) => AuthResult;
  signInWithGoogle: () => AuthResult;
  signInWithOAuth: (provider: OAuthProvider) => AuthResult;

  signOut: () => Promise<void>;
  resetPassword: (email: string) => AuthResult;
  updatePassword: (newPassword: string) => AuthResult;
}

/* =======================
   Context
======================= */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const getOrigin = (): string =>
  typeof window === 'undefined' ? '' : window.location.origin;

/* =======================
   Provider
======================= */

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        setSession(data.session);
        setUser(data.session?.user ?? null);
        setLoading(false);
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const origin = getOrigin();

  /* =======================
     Auth Actions
  ======================= */

  const signUp = useCallback<AuthContextType['signUp']>(
    async (email, password, fullName) => {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${origin}/app`,
          data: { full_name: fullName },
        },
      });
      return { error };
    },
    [origin]
  );

  const signIn = useCallback<AuthContextType['signIn']>(
    async (email, password) => {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      return { error };
    },
    []
  );

  const signInWithOAuth = useCallback<AuthContextType['signInWithOAuth']>(
    async (provider) => {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: `${origin}/app` },
      });
      return { error };
    },
    [origin]
  );

  const signInWithGoogle = useCallback<AuthContextType['signInWithGoogle']>(
    () => signInWithOAuth('google'),
    [signInWithOAuth]
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  const resetPassword = useCallback<AuthContextType['resetPassword']>(
    async (email) => {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${origin}/reset-password`,
      });
      return { error };
    },
    [origin]
  );

  const updatePassword = useCallback<AuthContextType['updatePassword']>(
    async (newPassword) => {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      return { error };
    },
    []
  );

  /* =======================
     Context Value
  ======================= */

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      session,
      loading,
      signUp,
      signIn,
      signInWithGoogle,
      signInWithOAuth,
      signOut,
      resetPassword,
      updatePassword,
    }),
    [
      user,
      session,
      loading,
      signUp,
      signIn,
      signInWithGoogle,
      signInWithOAuth,
      signOut,
      resetPassword,
      updatePassword,
    ]
  );

  //return (<AuthContext.Provider value={value}>{children}</AuthContext.Provider>);
  return 0;
};


export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
