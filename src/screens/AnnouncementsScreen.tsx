import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppScreen } from '@/components/AppScreen';
import { FormField } from '@/components/FormField';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { createDocument, subscribeCollection } from '@/services/firestoreService';
import { auth } from '@/firebase/config';
import { Announcement } from '@/types/models';

export function AnnouncementsScreen() {
  const { isAdmin } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => subscribeCollection<Announcement>('announcements', setAnnouncements), []);

  const postAnnouncement = async () => {
    if (!isAdmin) return Alert.alert('Admin only', 'Only admin can post announcements.');
    if (!title || !message) return;
    await createDocument('announcements', {
      title,
      message,
      createdBy: auth.currentUser?.uid,
    });
    setTitle('');
    setMessage('');
  };

  return (
    <AppScreen>
      <Text style={styles.title}>Announcements</Text>
      {isAdmin && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>New Announcement</Text>
          <FormField label="Title" value={title} onChangeText={setTitle} />
          <FormField label="Message" value={message} onChangeText={setMessage} multiline />
          <Pressable style={styles.button} onPress={postAnnouncement}><Text style={styles.buttonText}>Post</Text></Pressable>
        </View>
      )}

      {announcements.map((item) => (
        <View style={styles.card} key={item.id}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.meta}>{item.message}</Text>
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
});
