import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  serverTimestamp,
  where
} from 'firebase/firestore';
import { db } from '../firebase/config';

export const coll = {
  users: collection(db, 'users'),
  scheduleItems: collection(db, 'scheduleItems'),
  jobs: collection(db, 'jobs'),
  contacts: collection(db, 'contacts'),
  tasks: collection(db, 'tasks'),
  announcements: collection(db, 'announcements')
};

export function liveQuery<T>(collectionName: keyof typeof coll, onData: (data: T[]) => void, orderByField = 'createdAt') {
  const q = query(coll[collectionName], orderBy(orderByField, 'desc'));
  return onSnapshot(q, (snap) => {
    onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T));
  });
}

export async function createDoc(collectionName: keyof typeof coll, payload: Record<string, unknown>) {
  await addDoc(coll[collectionName], { ...payload, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
}

export async function updateDocById(collectionName: keyof typeof coll, id: string, payload: Record<string, unknown>) {
  await updateDoc(doc(db, collectionName, id), { ...payload, updatedAt: serverTimestamp() });
}

export async function upsertUser(uid: string, payload: Record<string, unknown>) {
  await setDoc(doc(db, 'users', uid), { ...payload, updatedAt: serverTimestamp() }, { merge: true });
}

export async function deleteDocById(collectionName: keyof typeof coll, id: string) {
  await deleteDoc(doc(db, collectionName, id));
}

export function liveUserById(uid: string, onData: (docData: any | null) => void) {
  return onSnapshot(doc(db, 'users', uid), (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null));
}

export function liveJobsByContact(contactId: string, onData: (items: any[]) => void) {
  const q = query(coll.jobs, where('contactId', '==', contactId));
  return onSnapshot(q, (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}
