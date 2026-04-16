import { useEffect, useState } from 'react';
import { liveQuery } from '../services/firestoreService';

export function useCollection<T>(collectionName: 'users' | 'scheduleItems' | 'jobs' | 'contacts' | 'tasks' | 'announcements', orderByField = 'createdAt') {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = liveQuery<T>(collectionName, (data) => {
      setItems(data);
      setLoading(false);
    }, orderByField);

    return () => unsub();
  }, [collectionName, orderByField]);

  return { items, loading };
}
