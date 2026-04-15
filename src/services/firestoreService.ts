import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '@/firebase/config';

export function subscribeCollection<T>(
  collectionName: string,
  onData: (items: T[]) => void,
  orderField = 'createdAt',
  direction: 'asc' | 'desc' = 'desc'
) {
  const q = query(collection(db, collectionName), orderBy(orderField, direction));
  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as T[];
    onData(items);
  });
}

export function subscribeByField<T>(
  collectionName: string,
  fieldName: string,
  value: string,
  onData: (items: T[]) => void,
  orderField = 'updatedAt'
) {
  const q = query(collection(db, collectionName), where(fieldName, '==', value), orderBy(orderField, 'desc'));
  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as T[];
    onData(items);
  });
}

export async function createDocument(collectionName: string, data: Record<string, unknown>) {
  return addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateDocument(collectionName: string, id: string, data: Record<string, unknown>) {
  return updateDoc(doc(db, collectionName, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function removeDocument(collectionName: string, id: string) {
  return deleteDoc(doc(db, collectionName, id));
}
