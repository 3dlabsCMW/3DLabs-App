import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { AppScreen } from '@/components/AppScreen';
import { FormField } from '@/components/FormField';
import { colors } from '@/constants/theme';
import { Contact } from '@/types/models';
import { auth } from '@/firebase/config';
import { createDocument, subscribeCollection } from '@/services/firestoreService';

export function ContactsScreen() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => subscribeCollection<Contact>('contacts', setContacts, 'lastName', 'asc'), []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return contacts.filter((c) => `${c.firstName} ${c.lastName} ${c.companyName ?? ''}`.toLowerCase().includes(q));
  }, [contacts, search]);

  const addContact = async () => {
    await createDocument('contacts', {
      firstName,
      lastName,
      email,
      phone,
      companyName: '',
      notes: '',
      createdBy: auth.currentUser?.uid,
    });
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
  };

  return (
    <AppScreen>
      <Text style={styles.title}>Contacts</Text>
      <TextInput style={styles.search} placeholder="Search contacts" value={search} onChangeText={setSearch} />
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Quick Add Contact</Text>
        <FormField label="First Name" value={firstName} onChangeText={setFirstName} />
        <FormField label="Last Name" value={lastName} onChangeText={setLastName} />
        <FormField label="Email" value={email} onChangeText={setEmail} />
        <FormField label="Phone" value={phone} onChangeText={setPhone} />
        <Pressable style={styles.button} onPress={addContact}><Text style={styles.buttonText}>Add Contact</Text></Pressable>
      </View>
      {filtered.map((c) => (
        <View style={styles.card} key={c.id}>
          <Text style={styles.itemTitle}>{c.lastName}, {c.firstName}</Text>
          <Text style={styles.meta}>{c.email} • {c.phone}</Text>
        </View>
      ))}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  search: { backgroundColor: 'white', borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 10 },
  sectionTitle: { fontWeight: '700', color: colors.text },
  card: { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 },
  button: { backgroundColor: colors.primary, padding: 12, borderRadius: 10 },
  buttonText: { textAlign: 'center', color: 'white', fontWeight: '700' },
  itemTitle: { fontWeight: '600', color: colors.text },
  meta: { color: colors.muted },
});
