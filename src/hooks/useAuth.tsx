import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { User, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { liveUserById, upsertUser } from '../services/firestoreService';
import { AppUser } from '../types/models';

interface AuthContextValue {
  user: User | null;
  profile: AppUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (authUser) => {
      setUser(authUser);
      if (!authUser) {
        setProfile(null);
        setLoading(false);
        return;
      }

      const unsubUser = liveUserById(authUser.uid, async (doc) => {
        if (!doc) {
          const role = authUser.email === process.env.EXPO_PUBLIC_ADMIN_EMAIL ? 'admin' : 'team';
          await upsertUser(authUser.uid, {
            name: authUser.displayName || authUser.email?.split('@')[0] || 'User',
            email: authUser.email,
            role,
            active: true
          });
        } else {
          setProfile(doc as AppUser);
          setLoading(false);
        }
      });

      return unsubUser;
    });

    return () => unsub();
  }, []);

  const value = useMemo(
    () => ({
      user,
      profile,
      loading,
      signIn: async (email: string, password: string) => {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      },
      signOutUser: async () => {
        await signOut(auth);
      },
      isAdmin: profile?.role === 'admin' && profile?.active === true
    }),
    [loading, profile, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
