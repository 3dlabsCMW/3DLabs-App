import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '../firebase/config';

export async function uploadJobImage(jobId: string, uri: string, uid: string) {
  const response = await fetch(uri);
  const blob = await response.blob();
  const fileName = `${Date.now()}-${Math.random().toString(16).slice(2)}.jpg`;
  const path = `jobImages/${jobId}/${fileName}`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, blob);
  const downloadURL = await getDownloadURL(storageRef);

  return {
    downloadURL,
    storagePath: path,
    uploadedBy: uid,
    uploadedAt: new Date().toISOString()
  };
}
