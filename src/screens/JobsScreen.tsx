import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { AppScreen } from '@/components/AppScreen';
import { FormField } from '@/components/FormField';
import { StatusChip } from '@/components/StatusChip';
import { colors } from '@/constants/theme';
import { Job } from '@/types/models';
import { createDocument, subscribeCollection, updateDocument } from '@/services/firestoreService';
import { uploadJobImage } from '@/services/storageService';
import { auth } from '@/firebase/config';

export function JobsScreen() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const userId = auth.currentUser?.uid ?? '';

  useEffect(() => subscribeCollection<Job>('jobs', setJobs, 'dueDate', 'asc'), []);

  const addJob = async () => {
    if (!title || !dueDate) return Alert.alert('Missing data', 'Job title and due date are required.');
    await createDocument('jobs', {
      referenceId: `JOB-${Date.now().toString().slice(-6)}`,
      title,
      description,
      contactId: '',
      dueDate,
      estimatedCompletionDate: '',
      status: 'not_started',
      priority: 'medium',
      assignedUserIds: [userId],
      notes: [],
      images: [],
      createdBy: userId,
      lastUpdatedBy: userId,
    });
    setTitle('');
    setDescription('');
    setDueDate('');
  };

  const uploadImage = async (job: Job) => {
    const pick = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.6 });
    if (pick.canceled) return;
    const asset = pick.assets[0];
    const uploaded = await uploadJobImage(asset.uri, job.id, userId);
    await updateDocument('jobs', job.id, {
      images: [
        ...(job.images ?? []),
        {
          ...uploaded,
          uploadedBy: userId,
          uploadedAt: new Date(),
        },
      ],
      lastUpdatedBy: userId,
    });
  };

  const markInProgress = async (job: Job) => updateDocument('jobs', job.id, { status: 'in_progress', lastUpdatedBy: userId });

  return (
    <AppScreen>
      <Text style={styles.title}>Jobs</Text>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Quick Add Job</Text>
        <FormField label="Title" value={title} onChangeText={setTitle} />
        <FormField label="Description" value={description} onChangeText={setDescription} multiline />
        <FormField label="Due Date (YYYY-MM-DD)" value={dueDate} onChangeText={setDueDate} />
        <Pressable style={styles.button} onPress={addJob}><Text style={styles.buttonText}>Create Job</Text></Pressable>
      </View>

      {jobs.map((job) => (
        <View style={styles.card} key={job.id}>
          <Text style={styles.itemTitle}>{job.title}</Text>
          <Text style={styles.meta}>#{job.referenceId} • Due {job.dueDate}</Text>
          <StatusChip value={job.status} />
          <View style={styles.row}>
            <Pressable onPress={() => markInProgress(job)}><Text style={styles.link}>Mark In Progress</Text></Pressable>
            <Pressable onPress={() => uploadImage(job)}><Text style={styles.link}>Add Photo</Text></Pressable>
          </View>
          <View style={styles.imageRow}>
            {(job.images ?? []).slice(0, 3).map((img) => <Image key={img.storagePath} source={{ uri: img.downloadURL }} style={styles.image} />)}
          </View>
        </View>
      ))}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  sectionTitle: { fontWeight: '700', color: colors.text },
  card: { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 },
  button: { backgroundColor: colors.primary, padding: 12, borderRadius: 10 },
  buttonText: { textAlign: 'center', color: 'white', fontWeight: '700' },
  itemTitle: { fontWeight: '600', color: colors.text },
  meta: { color: colors.muted },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  link: { color: colors.primary, fontWeight: '600' },
  imageRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  image: { width: 72, height: 72, borderRadius: 8 },
});
