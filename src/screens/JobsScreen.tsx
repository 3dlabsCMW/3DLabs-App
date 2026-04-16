import React, { useState } from 'react';
import { Image, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ScreenContainer } from '../components/ScreenContainer';
import { SectionCard } from '../components/SectionCard';
import { SimpleInput } from '../components/SimpleInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useCollection } from '../hooks/useCollection';
import { useAuth } from '../hooks/useAuth';
import { createDoc, updateDocById } from '../services/firestoreService';
import { uploadJobImage } from '../services/storageService';
import { Contact, Job } from '../types/models';
import { formatDate, todayISO } from '../utils/date';

export function JobsScreen() {
  const { items } = useCollection<Job>('jobs', 'dueDate');
  const { items: contacts } = useCollection<Contact>('contacts', 'lastName');
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState(todayISO());

  const addJob = async () => {
    if (!user || !title) return;
    await createDoc('jobs', {
      jobNumber: `JOB-${Date.now().toString().slice(-6)}`,
      title,
      dueDate,
      status: 'not_started',
      priority: 'medium',
      assignedUserIds: [user.uid],
      images: [],
      createdBy: user.uid
    });
    setTitle('');
  };

  const addImage = async (jobId: string) => {
    if (!user) return;
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.7 });
    if (result.canceled) return;

    const uploaded = await uploadJobImage(jobId, result.assets[0].uri, user.uid);
    const job = items.find((j) => j.id === jobId);
    const existing = job?.images || [];
    await updateDocById('jobs', jobId, { images: [...existing, uploaded], lastUpdatedBy: user.uid });
  };

  return (
    <ScreenContainer>
      <SectionCard title="Add Job">
        <SimpleInput label="Title" value={title} onChangeText={setTitle} />
        <SimpleInput label="Due Date (YYYY-MM-DD)" value={dueDate} onChangeText={setDueDate} />
        <PrimaryButton label="Create Job" onPress={addJob} />
      </SectionCard>

      <SectionCard title="Job List (nearest deadline first)">
        {items.map((job) => {
          const contact = contacts.find((c) => c.id === job.contactId);
          return (
            <View key={job.id} style={{ gap: 6, marginBottom: 12 }}>
              <Text style={{ fontWeight: '700' }}>{job.jobNumber} • {job.title}</Text>
              <Text>Status: {job.status} • Priority: {job.priority} • Due: {formatDate(job.dueDate)}</Text>
              <Text>Customer: {contact ? `${contact.firstName} ${contact.lastName}` : 'None linked'}</Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <PrimaryButton label="In Progress" onPress={() => updateDocById('jobs', job.id, { status: 'in_progress' })} variant="ghost" />
                <PrimaryButton label="Completed" onPress={() => updateDocById('jobs', job.id, { status: 'completed' })} />
                <PrimaryButton label="Add Photo" onPress={() => addImage(job.id)} variant="ghost" />
              </View>
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                {job.images?.map((img) => (
                  <Image key={img.storagePath} source={{ uri: img.downloadURL }} style={{ width: 72, height: 72, borderRadius: 8 }} />
                ))}
              </View>
            </View>
          );
        })}
      </SectionCard>
    </ScreenContainer>
  );
}
