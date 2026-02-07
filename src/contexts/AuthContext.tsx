import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '../lib/supabaseClient';
import type { AuthChangeEvent, Session, User } from '@supabase/supabase-js';

export type Role = 'owner' | 'admin' | 'instructor' | 'member';

export interface UserProfile {
  id: string;
  email: string | null;
  full_name?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  year?: 'Tek1' | 'Tek2' | 'Tek3' | null;
  role?: Role;
  avatar_url?: string | null;
  level: number;
  xp: number;
  completedCourses: number;
  badges: string[];
}

type DBProfile = {
  id: string;
  email: string | null;
  first_name: string | null;
  last_name: string | null;
  full_name: string | null;
  year: 'Tek1' | 'Tek2' | 'Tek3' | null;
  role: Role;
  avatar_url: string | null;
  level: number;
  xp: number;
  completed_courses: number;
  badges: string[];
  updated_at?: string;
};

interface AuthContextType {
  user: UserProfile | null;
  profile: DBProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  register: (
    email: string,
    password: string,
    extra: { firstName: string; lastName: string; year: 'Tek1' | 'Tek2' | 'Tek3' }
  ) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  refreshProfile: () => Promise<void>;
  updateProfile: (patch: Partial<DBProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<DBProfile | null>(null);

  // Load session on mount and subscribe to changes
  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(mapUser(session.user));
        try {
          await loadProfile(session.user.id);
        } catch (err) {
          // eslint-disable-next-line no-console
          console.warn('loadProfile at init failed:', err);
        }
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    };
    init();

    const { data: listener } = supabase.auth.onAuthStateChange((
      _event: AuthChangeEvent,
      session: Session | null
    ) => {
      if (session?.user) {
        setUser(mapUser(session.user));
        loadProfile(session.user.id).catch((err) => {
          // eslint-disable-next-line no-console
          console.warn('loadProfile on state change failed:', err);
        });
      } else {
        setUser(null);
        setProfile(null);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const mapUser = (u: User): UserProfile => ({
    id: u.id,
    email: u.email,
    full_name: u.user_metadata?.full_name ?? null,
    first_name: u.user_metadata?.first_name ?? null,
    last_name: u.user_metadata?.last_name ?? null,
    year: (u.user_metadata?.year as 'Tek1' | 'Tek2' | 'Tek3' | null) ?? null,
    role: (u.app_metadata?.role as Role) ?? 'member',
    avatar_url: u.user_metadata?.avatar_url ?? null,
    level: u.user_metadata?.level ?? 1,
    xp: u.user_metadata?.xp ?? 0,
    completedCourses: u.user_metadata?.completedCourses ?? 0,
    badges: u.user_metadata?.badges ?? [],
  });

  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    if (data.user) {
      setUser(mapUser(data.user));
      try {
        await ensureProfile(data.user, {
          firstName: data.user.user_metadata?.first_name,
          lastName: data.user.user_metadata?.last_name,
          year: data.user.user_metadata?.year,
        });
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn('ensureProfile on login failed:', err);
      }
      try {
        await loadProfile(data.user.id);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn('loadProfile on login failed:', err);
      }
    }
    return {};
  };

  const register = async (
    email: string,
    password: string,
    extra: { firstName: string; lastName: string; year: 'Tek1' | 'Tek2' | 'Tek3' }
  ) => {
    const { error, data } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: extra.firstName,
          last_name: extra.lastName,
          full_name: `${extra.firstName} ${extra.lastName}`,
          year: extra.year,
          role: 'member',
          level: 1,
          xp: 0,
          completedCourses: 0,
          badges: [],
        },
        emailRedirectTo: window.location.origin + '/auth?mode=login',
      },
    });
    if (error) return { error: error.message };
    if (data.user) {
      setUser(mapUser(data.user));
      // If session exists (email confirmation disabled), create profile immediately
      try {
        await ensureProfile(data.user, {
          firstName: extra.firstName,
          lastName: extra.lastName,
          year: extra.year,
        });
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn('ensureProfile on register failed:', err);
      }
      try {
        await loadProfile(data.user.id);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn('loadProfile on register failed:', err);
      }
    }
    return {};
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const isAuthenticated = user !== null;

  // Ensure a profile row exists with core details
  const ensureProfile = async (
    u: User,
    extra: { firstName?: string; lastName?: string; year?: 'Tek1' | 'Tek2' | 'Tek3' | null }
  ) => {
    const payload = {
      id: u.id,
      email: u.email,
      first_name: extra.firstName ?? u.user_metadata?.first_name ?? null,
      last_name: extra.lastName ?? u.user_metadata?.last_name ?? null,
      year: (extra.year as 'Tek1' | 'Tek2' | 'Tek3' | null) ?? (u.user_metadata?.year as any) ?? null,
      full_name: `${extra.firstName ?? u.user_metadata?.first_name ?? ''} ${extra.lastName ?? u.user_metadata?.last_name ?? ''}`.trim() || null,
      role: (u.app_metadata?.role as Role) ?? 'member',
      avatar_url: u.user_metadata?.avatar_url ?? null,
      level: u.user_metadata?.level ?? 1,
      xp: u.user_metadata?.xp ?? 0,
      completed_courses: u.user_metadata?.completedCourses ?? 0,
      badges: u.user_metadata?.badges ?? [],
      updated_at: new Date().toISOString(),
    } as any;

    await supabase.from('profiles').upsert(payload, { onConflict: 'id' });
  };

  type DBProfile = {
    id: string;
    email: string | null;
    first_name: string | null;
    last_name: string | null;
    full_name: string | null;
    year: 'Tek1' | 'Tek2' | 'Tek3' | null;
    role: Role;
    avatar_url: string | null;
    level: number;
    xp: number;
    completed_courses: number;
    badges: string[];
    updated_at?: string;
  };

  const loadProfile = async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('id, email, first_name, last_name, full_name, year, role, avatar_url, level, xp, completed_courses, badges, updated_at')
      .eq('id', userId)
      .single();
    if (data) setProfile(data as DBProfile);
  };

  const refreshProfile = async () => {
    if (!user) return;
    await loadProfile(user.id);
  };

  const updateProfile = async (patch: Partial<DBProfile>) => {
    if (!user) return;
    const updates = { ...patch, updated_at: new Date().toISOString() } as Partial<DBProfile> & { updated_at: string };
    await supabase.from('profiles').update(updates).eq('id', user.id);
    // Merge if we already have a profile; otherwise reload from DB to ensure state is in sync
    setProfile((prev) => (prev ? { ...prev, ...updates } as DBProfile : prev));
    if (!profile) {
      await loadProfile(user.id);
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, login, register, logout, isAuthenticated, refreshProfile, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};