import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Calendar from 'expo-calendar';
import { AppScreen } from '@/components/AppScreen';
import { FormField } from '@/components/FormField';
import { StatusChip } from '@/components/StatusChip';
import { colors } from '@/constants/theme';
import { ScheduleItem } from '@/types/models';
import { createDocument, subscribeCollection } from '@/services/firestoreService';
import { auth } from '@/firebase/config';

export function ScheduleScreen() {
  const [items, setItems] = useState<ScheduleItem[]>([]);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');

  useEffect(() => subscribeCollection<ScheduleItem>('scheduleItems', setItems, 'date', 'asc'), []);

  const addItem = async () => {
    if (!title || !date) return Alert.alert('Missing data', 'Title and date are required.');
    await createDocument('scheduleItems', {
      title,
      date,
      startTime,
      category: 'meeting',
      status: 'scheduled',
      assignedUserIds: [auth.currentUser?.uid],
      createdBy: auth.currentUser?.uid,
      details: '',
    });
    setTitle('');
    setDate('');
  };

  const addToDeviceCalendar = async (item: ScheduleItem) => {
    const { status } = await Calendar.requestCalendarPermissionsAsync();
    if (status !== 'granted') return Alert.alert('Permission required', 'Calendar permission is needed.');

    const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
    const calendarId = calendars.find((c) => c.allowsModifications)?.id;
    if (!calendarId) return Alert.alert('No calendar found', 'Please create a calendar first on device.');

    const start = new Date(`${item.date}T${item.startTime}:00`);
    await Calendar.createEventAsync(calendarId, {
      title: item.title,
      notes: item.details,
      location: item.location,
      startDate: start,
      endDate: new Date(start.getTime() + 60 * 60 * 1000),
    });
    Alert.alert('Added', 'Schedule item added to your phone calendar.');
  };

  return (
    <AppScreen>
      <Text style={styles.title}>Schedule</Text>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Quick Add (Admin)</Text>
        <FormField label="Title" value={title} onChangeText={setTitle} />
        <FormField label="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} />
        <FormField label="Start Time (HH:mm)" value={startTime} onChangeText={setStartTime} />
        <Pressable style={styles.button} onPress={addItem}>
          <Text style={styles.buttonText}>Add Schedule Item</Text>
        </Pressable>
      </View>

      {items.map((item) => (
        <View style={styles.card} key={item.id}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.meta}>{item.date} • {item.startTime}</Text>
          <StatusChip value={item.status} />
          <Pressable onPress={() => addToDeviceCalendar(item)}>
            <Text style={styles.link}>Add to My Phone Calendar</Text>
          </Pressable>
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
  link: { color: colors.primary, fontWeight: '600' },
});
