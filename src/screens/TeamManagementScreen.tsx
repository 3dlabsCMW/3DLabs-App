import React, { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { SectionCard } from '../components/SectionCard';
import { SimpleInput } from '../components/SimpleInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useCollection } from '../hooks/useCollection';
import { AppUser } from '../types/models';
import { updateDocById } from '../services/firestoreService';

export function TeamManagementScreen() {
  const { items: users } = useCollection<AppUser>('users');
  const [email, setEmail] = useState('');

  return (
    <ScreenContainer>
      <SectionCard title="Add User (Admin workflow)">
        <Text>In MVP, create auth users in Firebase Console, then they appear after first login.</Text>
        <SimpleInput label="Invite email note" value={email} onChangeText={setEmail} />
        <PrimaryButton label="Copy process" onPress={() => Alert.alert('Process', '1) Create user in Firebase Auth\n2) Share password reset\n3) User logs in\n4) Update role here')} variant="ghost" />
      </SectionCard>

      <SectionCard title="Team Members">
        {users.map((u) => (
          <View key={u.id} style={{ marginBottom: 12, gap: 5 }}>
            <Text style={{ fontWeight: '700' }}>{u.name} ({u.email})</Text>
            <Text>Role: {u.role} • Status: {u.active ? 'active' : 'inactive'}</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <PrimaryButton label={u.role === 'admin' ? 'Set Team' : 'Set Admin'} onPress={() => updateDocById('users', u.id, { role: u.role === 'admin' ? 'team' : 'admin' })} variant="ghost" />
              <PrimaryButton label={u.active ? 'Deactivate' : 'Activate'} onPress={() => updateDocById('users', u.id, { active: !u.active })} variant="danger" />
            </View>
          </View>
        ))}
      </SectionCard>
    </ScreenContainer>
  );
}
