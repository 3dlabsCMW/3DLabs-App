import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { SectionCard } from '../components/SectionCard';
import { SimpleInput } from '../components/SimpleInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useCollection } from '../hooks/useCollection';
import { useAuth } from '../hooks/useAuth';
import { createDoc, deleteDocById, updateDocById } from '../services/firestoreService';
import { AppUser, Task } from '../types/models';

export function TasksScreen() {
  const { isAdmin, user } = useAuth();
  const { items: tasks } = useCollection<Task>('tasks');
  const { items: users } = useCollection<AppUser>('users');
  const [title, setTitle] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | Task['status']>('all');

  const visibleTasks = useMemo(() => tasks.filter((t) => (filterStatus === 'all' ? true : t.status === filterStatus)), [tasks, filterStatus]);

  return (
    <ScreenContainer>
      {isAdmin && (
        <SectionCard title="Quick Add Task">
          <SimpleInput label="Task title" value={title} onChangeText={setTitle} />
          <PrimaryButton
            label="Add"
            onPress={async () => {
              if (!user || !title) return;
              await createDoc('tasks', {
                title,
                priority: 'medium',
                assignedUserIds: [user.uid],
                status: 'todo',
                createdBy: user.uid
              });
              setTitle('');
            }}
          />
        </SectionCard>
      )}

      <SectionCard
        title="Filters"
        right={<PrimaryButton label={`Status: ${filterStatus}`} onPress={() => setFilterStatus(filterStatus === 'all' ? 'todo' : filterStatus === 'todo' ? 'in_progress' : filterStatus === 'in_progress' ? 'done' : 'all')} variant="ghost" />}
      >
        <Text>Tap to cycle: all → todo → in_progress → done.</Text>
      </SectionCard>

      <SectionCard title="Shared Tasks">
        {visibleTasks.map((task) => (
          <View key={task.id} style={{ marginBottom: 10, gap: 4 }}>
            <Text style={{ fontWeight: '700' }}>{task.title}</Text>
            <Text>Status: {task.status} • Priority: {task.priority}</Text>
            <Text>Assigned: {task.assignedUserIds.map((id) => users.find((u) => u.id === id)?.name || 'Unknown').join(', ')}</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <PrimaryButton label="Todo" onPress={() => updateDocById('tasks', task.id, { status: 'todo' })} variant="ghost" />
              <PrimaryButton label="In Progress" onPress={() => updateDocById('tasks', task.id, { status: 'in_progress' })} variant="ghost" />
              <PrimaryButton label="Done" onPress={() => updateDocById('tasks', task.id, { status: 'done' })} />
              {isAdmin && <PrimaryButton label="Delete" onPress={() => deleteDocById('tasks', task.id)} variant="danger" />}
            </View>
          </View>
        ))}
      </SectionCard>
    </ScreenContainer>
  );
}
