import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { SectionCard } from '../components/SectionCard';
import { SimpleInput } from '../components/SimpleInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useCollection } from '../hooks/useCollection';
import { Announcement } from '../types/models';
import { createDoc } from '../services/firestoreService';
import { useAuth } from '../hooks/useAuth';

export function AnnouncementsScreen() {
  const { isAdmin, user } = useAuth();
  const { items } = useCollection<Announcement>('announcements');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  return (
    <ScreenContainer>
      {isAdmin && (
        <SectionCard title="Post Announcement">
          <SimpleInput label="Title" value={title} onChangeText={setTitle} />
          <SimpleInput label="Message" value={message} onChangeText={setMessage} multiline />
          <PrimaryButton
            label="Publish"
            onPress={async () => {
              if (!user) return;
              await createDoc('announcements', { title, message, createdBy: user.uid });
              setTitle('');
              setMessage('');
            }}
          />
        </SectionCard>
      )}
      <SectionCard title="Latest First">
        {items.map((item) => (
          <View key={item.id} style={{ marginBottom: 10 }}>
            <Text style={{ fontWeight: '700' }}>{item.title}</Text>
            <Text>{item.message}</Text>
          </View>
        ))}
      </SectionCard>
    </ScreenContainer>
  );
}
