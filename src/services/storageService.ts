import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '@/firebase/config';

export async function uploadJobImage(uri: string, jobId: string, userId: string) {
  const response = await fetch(uri);
  const blob = await response.blob();
  const path = `jobImages/${jobId}/${Date.now()}-${userId}.jpg`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, blob);
  const downloadURL = await getDownloadURL(storageRef);
  return { storagePath: path, downloadURL };
}
