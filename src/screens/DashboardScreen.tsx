import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { SectionCard } from '../components/SectionCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { useCollection } from '../hooks/useCollection';
import { Announcement, Job, ScheduleItem, Task } from '../types/models';
import { formatDate, todayISO } from '../utils/date';
import { registerForNotifications } from '../services/notificationService';
import { useAuth } from '../hooks/useAuth';

export function DashboardScreen() {
  const { signOutUser } = useAuth();
  const { items: schedule } = useCollection<ScheduleItem>('scheduleItems');
  const { items: jobs } = useCollection<Job>('jobs');
  const { items: tasks } = useCollection<Task>('tasks');
  const { items: announcements } = useCollection<Announcement>('announcements');

  useEffect(() => {
    registerForNotifications();
  }, []);

  return (
    <ScreenContainer>
      <PrimaryButton label="Sign out" onPress={signOutUser} variant="ghost" />
      <SectionCard title="Today's Schedule">
        {schedule.filter((s) => s.date === todayISO()).slice(0, 4).map((s) => (
          <Text key={s.id}>{s.startTime} • {s.title}</Text>
        ))}
      </SectionCard>
      <SectionCard title="Upcoming Jobs">
        {jobs.slice(0, 4).map((j) => (
          <Text key={j.id}>{j.jobNumber} • {j.title} ({formatDate(j.dueDate)})</Text>
        ))}
      </SectionCard>
      <SectionCard title="Upcoming Tasks">
        {tasks.filter((t) => t.status !== 'done').slice(0, 4).map((t) => (
          <Text key={t.id}>{t.title} • {t.priority}</Text>
        ))}
      </SectionCard>
      <SectionCard title="Latest Announcement">
        {announcements[0] ? (
          <View>
            <Text style={{ fontWeight: '700' }}>{announcements[0].title}</Text>
            <Text>{announcements[0].message}</Text>
          </View>
        ) : (
          <Text>No announcements yet.</Text>
        )}
      </SectionCard>
    </ScreenContainer>
  );
}
