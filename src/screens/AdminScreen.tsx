import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppScreen } from '@/components/AppScreen';
import { FormField } from '@/components/FormField';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { createDocument, removeDocument, subscribeCollection, updateDocument } from '@/services/firestoreService';
import { logout } from '@/services/authService';
import { UserProfile } from '@/types/models';

export function AdminScreen() {
  const { isAdmin, profile } = useAuth();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => subscribeCollection<UserProfile>('users', setUsers), []);

  const addUserProfile = async () => {
    if (!isAdmin) return Alert.alert('Access denied', 'Only admin can manage users.');
    await createDocument('users', { name, email, role: 'team', active: true });
    setName('');
    setEmail('');
  };

  const toggleActive = async (user: UserProfile) => {
    await updateDocument('users', user.id, { active: !user.active });
  };

  const toggleRole = async (user: UserProfile) => {
    await updateDocument('users', user.id, { role: user.role === 'admin' ? 'team' : 'admin' });
  };

  const removeUser = async (id: string) => removeDocument('users', id);

  return (
    <AppScreen>
      <Text style={styles.title}>Admin & Team</Text>
      <Text style={styles.meta}>Signed in as {profile?.name ?? profile?.email}</Text>
      {isAdmin ? (
        <>
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Add Team Member Profile</Text>
            <FormField label="Name" value={name} onChangeText={setName} />
            <FormField label="Email" value={email} onChangeText={setEmail} />
            <Pressable style={styles.button} onPress={addUserProfile}><Text style={styles.buttonText}>Add User</Text></Pressable>
          </View>

          {users.map((user) => (
            <View style={styles.card} key={user.id}>
              <Text style={styles.itemTitle}>{user.name}</Text>
              <Text style={styles.meta}>{user.email} • {user.role} • {user.active ? 'active' : 'inactive'}</Text>
              <View style={styles.row}>
                <Pressable onPress={() => toggleActive(user)}><Text style={styles.link}>{user.active ? 'Deactivate' : 'Activate'}</Text></Pressable>
                <Pressable onPress={() => toggleRole(user)}><Text style={styles.link}>Change Role</Text></Pressable>
                <Pressable onPress={() => removeUser(user.id)}><Text style={styles.delete}>Remove</Text></Pressable>
              </View>
            </View>
          ))}
        </>
      ) : (
        <Text style={styles.meta}>You do not have admin access.</Text>
      )}
      <Pressable style={styles.logout} onPress={logout}><Text style={styles.logoutText}>Sign Out</Text></Pressable>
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
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  link: { color: colors.primary, fontWeight: '600' },
  delete: { color: colors.danger, fontWeight: '600' },
  logout: { borderRadius: 10, borderWidth: 1, borderColor: colors.border, padding: 12 },
  logoutText: { textAlign: 'center', fontWeight: '700', color: colors.text },
});
