import React, { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { SectionCard } from '../components/SectionCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { SimpleInput } from '../components/SimpleInput';
import { useCollection } from '../hooks/useCollection';
import { useAuth } from '../hooks/useAuth';
import { createDoc, updateDocById } from '../services/firestoreService';
import { addScheduleToDeviceCalendar } from '../services/calendarService';
import { ScheduleItem } from '../types/models';
import { todayISO } from '../utils/date';

export function ScheduleScreen() {
  const { isAdmin, user } = useAuth();
  const { items } = useCollection<ScheduleItem>('scheduleItems', 'date');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(todayISO());
  const [startTime, setStartTime] = useState('09:00');

  const addItem = async () => {
    if (!isAdmin || !user) return;
    await createDoc('scheduleItems', {
      title,
      date,
      startTime,
      category: 'meeting',
      status: 'scheduled',
      assignedUserIds: [user.uid],
      createdBy: user.uid
    });
    setTitle('');
  };

  return (
    <ScreenContainer>
      {isAdmin && (
        <SectionCard title="Create Schedule Item">
          <SimpleInput label="Title" value={title} onChangeText={setTitle} />
          <SimpleInput label="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} />
          <SimpleInput label="Start Time (HH:mm)" value={startTime} onChangeText={setStartTime} />
          <PrimaryButton label="Add" onPress={addItem} />
        </SectionCard>
      )}

      <SectionCard title="Today">
        {items.filter((i) => i.date === todayISO()).map((item) => (
          <View key={item.id} style={{ marginBottom: 8 }}>
            <Text>{item.startTime} • {item.title}</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <PrimaryButton label="Add to Phone Calendar" onPress={() => addScheduleToDeviceCalendar(item)} variant="ghost" />
              {isAdmin && item.status !== 'completed' && (
                <PrimaryButton label="Mark Complete" onPress={async () => updateDocById('scheduleItems', item.id, { status: 'completed' })} />
              )}
            </View>
          </View>
        ))}
      </SectionCard>

      <SectionCard title="Upcoming List">
        {items.filter((i) => i.date >= todayISO()).map((item) => (
          <Text key={item.id}>{item.date} • {item.title} ({item.status})</Text>
        ))}
      </SectionCard>

      <SectionCard title="Simple Calendar View">
        <Text>Use the upcoming list grouped by date for MVP simplicity.</Text>
      </SectionCard>
    </ScreenContainer>
  );
}
