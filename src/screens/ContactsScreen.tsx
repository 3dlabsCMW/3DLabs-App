import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { SectionCard } from '../components/SectionCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { SimpleInput } from '../components/SimpleInput';
import { useCollection } from '../hooks/useCollection';
import { createDoc } from '../services/firestoreService';
import { Contact, Job } from '../types/models';
import { useAuth } from '../hooks/useAuth';

export function ContactsScreen() {
  const { user } = useAuth();
  const { items: contacts } = useCollection<Contact>('contacts', 'lastName');
  const { items: jobs } = useCollection<Job>('jobs', 'updatedAt');
  const [search, setSearch] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const visible = useMemo(() => contacts.filter((c) => `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase())), [contacts, search]);

  return (
    <ScreenContainer>
      <SectionCard title="Add Contact">
        <SimpleInput label="First name" value={firstName} onChangeText={setFirstName} />
        <SimpleInput label="Last name" value={lastName} onChangeText={setLastName} />
        <PrimaryButton
          label="Save"
          onPress={async () => {
            if (!user) return;
            await createDoc('contacts', {
              firstName,
              lastName,
              createdBy: user.uid,
              type: 'individual',
              preferredContactMethod: 'phone'
            });
            setFirstName('');
            setLastName('');
          }}
        />
      </SectionCard>

      <SectionCard title="Search">
        <SimpleInput label="Find contact" value={search} onChangeText={setSearch} placeholder="Type a name" />
      </SectionCard>

      <SectionCard title="Contacts (A-Z)">
        {visible.map((contact) => (
          <View key={contact.id} style={{ marginBottom: 10 }}>
            <Text style={{ fontWeight: '700' }}>{contact.lastName}, {contact.firstName}</Text>
            <Text>{contact.email || 'No email'} • {contact.phone || 'No phone'}</Text>
            <Text>Related jobs: {jobs.filter((j) => j.contactId === contact.id).length}</Text>
          </View>
        ))}
      </SectionCard>
    </ScreenContainer>
  );
}
