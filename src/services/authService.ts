import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '@/firebase/config';
import { UserProfile } from '@/types/models';

export async function login(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function logout() {
  return signOut(auth);
}

export function subscribeAuth(cb: (user: User | null) => void) {
  return onAuthStateChanged(auth, cb);
}

export async function ensureUserProfile(user: User) {
  const ref = doc(db, 'users', user.uid);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) {
    const profile: Omit<UserProfile, 'id'> = {
      name: user.displayName ?? user.email ?? 'Team Member',
      email: user.email ?? '',
      role: 'team',
      active: true,
      createdAt: serverTimestamp() as never,
      updatedAt: serverTimestamp() as never,
    };
    await setDoc(ref, profile);
  }
}

export async function getCurrentUserProfile(uid: string) {
  const userDoc = await getDoc(doc(db, 'users', uid));
  return userDoc.exists() ? ({ id: userDoc.id, ...userDoc.data() } as UserProfile) : null;
}
