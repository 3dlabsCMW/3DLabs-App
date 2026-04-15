import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { getCurrentUserProfile, subscribeAuth } from '@/services/authService';
import { UserProfile } from '@/types/models';

export function useAuth() {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeAuth(async (nextUser) => {
      setFirebaseUser(nextUser);
      if (nextUser) {
        const userProfile = await getCurrentUserProfile(nextUser.uid);
        setProfile(userProfile);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return unsub;
  }, []);

  return {
    firebaseUser,
    profile,
    loading,
    isAdmin: profile?.role === 'admin',
    isActive: profile?.active ?? true,
  };
}
