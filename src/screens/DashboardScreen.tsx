import { ReactNode, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppScreen } from '@/components/AppScreen';
import { StatusChip } from '@/components/StatusChip';
import { colors } from '@/constants/theme';
import { Announcement, Job, ScheduleItem, Task } from '@/types/models';
import { subscribeCollection } from '@/services/firestoreService';
import { isToday } from '@/utils/date';

export function DashboardScreen() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    const unsubs = [
      subscribeCollection<ScheduleItem>('scheduleItems', setSchedule, 'date', 'asc'),
      subscribeCollection<Job>('jobs', setJobs, 'dueDate', 'asc'),
      subscribeCollection<Task>('tasks', setTasks, 'dueDate', 'asc'),
      subscribeCollection<Announcement>('announcements', setAnnouncements),
    ];
    return () => unsubs.forEach((u) => u());
  }, []);

  const todaySchedule = useMemo(() => schedule.filter((item) => isToday(item.date)).slice(0, 3), [schedule]);

  return (
    <AppScreen>
      <Text style={styles.title}>Dashboard</Text>
      <Section title="Today's Schedule">
        {todaySchedule.map((item) => (
          <Row key={item.id} title={item.title} subtitle={`${item.startTime} • ${item.category}`} status={item.status} />
        ))}
        {todaySchedule.length === 0 && <Text style={styles.empty}>No schedule items today.</Text>}
      </Section>

      <Section title="Upcoming Jobs">
        {jobs.slice(0, 3).map((job) => (
          <Row key={job.id} title={job.title} subtitle={`Due ${job.dueDate}`} status={job.status} />
        ))}
      </Section>

      <Section title="Upcoming Tasks">
        {tasks.slice(0, 3).map((task) => (
          <Row key={task.id} title={task.title} subtitle={task.dueDate ?? 'No due date'} status={task.status} />
        ))}
      </Section>

      <Section title="Latest Announcement">
        {announcements[0] ? (
          <View style={styles.card}>
            <Text style={styles.rowTitle}>{announcements[0].title}</Text>
            <Text style={styles.rowSubtitle}>{announcements[0].message}</Text>
          </View>
        ) : (
          <Text style={styles.empty}>No announcements yet.</Text>
        )}
      </Section>
    </AppScreen>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Row({ title, subtitle, status }: { title: string; subtitle: string; status: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.rowTitle}>{title}</Text>
      <Text style={styles.rowSubtitle}>{subtitle}</Text>
      <StatusChip value={status} />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700', color: colors.text, marginBottom: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  card: { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 12, padding: 12, gap: 5 },
  rowTitle: { fontWeight: '600', color: colors.text },
  rowSubtitle: { color: colors.muted },
  empty: { color: colors.muted },
});
