import { useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppScreen } from '@/components/AppScreen';
import { FormField } from '@/components/FormField';
import { StatusChip } from '@/components/StatusChip';
import { colors } from '@/constants/theme';
import { Task } from '@/types/models';
import { auth } from '@/firebase/config';
import { createDocument, removeDocument, subscribeCollection, updateDocument } from '@/services/firestoreService';
import { useAuth } from '@/hooks/useAuth';

export function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'in_progress' | 'done'>('all');
  const { isAdmin } = useAuth();

  useEffect(() => subscribeCollection<Task>('tasks', setTasks, 'dueDate', 'asc'), []);

  const filteredTasks = useMemo(
    () => (statusFilter === 'all' ? tasks : tasks.filter((task) => task.status === statusFilter)),
    [tasks, statusFilter]
  );

  const addTask = async () => {
    if (!isAdmin) return Alert.alert('Admin only', 'Only admin can create tasks.');
    await createDocument('tasks', {
      title,
      dueDate,
      status: 'todo',
      priority: 'medium',
      assignedUserIds: [],
      createdBy: auth.currentUser?.uid,
    });
    setTitle('');
    setDueDate('');
  };

  const toggleDone = async (task: Task) => {
    await updateDocument('tasks', task.id, { status: task.status === 'done' ? 'todo' : 'done' });
  };

  const deleteTask = async (id: string) => {
    if (!isAdmin) return Alert.alert('Admin only', 'Only admin can permanently delete tasks.');
    await removeDocument('tasks', id);
  };

  return (
    <AppScreen>
      <Text style={styles.title}>Shared Tasks</Text>
      <View style={styles.filterRow}>
        {['all', 'todo', 'in_progress', 'done'].map((value) => (
          <Pressable key={value} onPress={() => setStatusFilter(value as never)}>
            <Text style={[styles.filterText, statusFilter === value && styles.active]}>{value.replace('_', ' ')}</Text>
          </Pressable>
        ))}
      </View>

      {isAdmin && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Quick Add Task</Text>
          <FormField label="Title" value={title} onChangeText={setTitle} />
          <FormField label="Due Date (optional)" value={dueDate} onChangeText={setDueDate} />
          <Pressable style={styles.button} onPress={addTask}><Text style={styles.buttonText}>Create Task</Text></Pressable>
        </View>
      )}

      {filteredTasks.map((task) => (
        <View style={styles.card} key={task.id}>
          <Text style={styles.itemTitle}>{task.title}</Text>
          <Text style={styles.meta}>{task.dueDate || 'No due date'}</Text>
          <StatusChip value={task.status} />
          <View style={styles.actionRow}>
            <Pressable onPress={() => toggleDone(task)}><Text style={styles.link}>Toggle Done</Text></Pressable>
            {isAdmin && <Pressable onPress={() => deleteTask(task.id)}><Text style={styles.delete}>Delete</Text></Pressable>}
          </View>
        </View>
      ))}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filterText: { paddingHorizontal: 10, paddingVertical: 6, borderWidth: 1, borderColor: colors.border, borderRadius: 999, color: colors.muted },
  active: { color: colors.primary, borderColor: colors.primary },
  sectionTitle: { fontWeight: '700', color: colors.text },
  card: { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 },
  button: { backgroundColor: colors.primary, padding: 12, borderRadius: 10 },
  buttonText: { textAlign: 'center', color: 'white', fontWeight: '700' },
  itemTitle: { fontWeight: '600', color: colors.text },
  meta: { color: colors.muted },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between' },
  link: { color: colors.primary, fontWeight: '600' },
  delete: { color: colors.danger, fontWeight: '600' },
});
