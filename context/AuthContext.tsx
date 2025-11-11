import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../services/supabaseService';
import { Session, User } from '../types';

interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  updateUserCredentials: (credentials: { email?: string, password?: string, name?: string }) => Promise<{ user: User | null, error: Error | null }>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        console.error("Error fetching session:", error);
      } else {
        setSession(data.session);
        setUser(data.session?.user ?? null);
      }
      setLoading(false);
    };

    getSession();
    
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };
  
  const updateUserCredentials = async (credentials: { email?: string, password?: string, name?: string }) => {
    const { data, error } = await supabase.auth.updateUser(credentials);
    return { user: data.user, error };
  };

  const value = {
    session,
    user,
    loading,
    signIn,
    signOut,
    updateUserCredentials,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};