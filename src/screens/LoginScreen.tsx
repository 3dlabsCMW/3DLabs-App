import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text } from 'react-native';
import { AppScreen } from '@/components/AppScreen';
import { FormField } from '@/components/FormField';
import { colors } from '@/constants/theme';
import { ensureUserProfile, login } from '@/services/authService';

export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onLogin = async () => {
    try {
      setSubmitting(true);
      const credential = await login(email, password);
      await ensureUserProfile(credential.user);
    } catch (error) {
      Alert.alert('Login failed', 'Please verify email/password and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppScreen>
      <Text style={styles.title}>3DLabs Internal</Text>
      <Text style={styles.subtitle}>Sign in to schedules, jobs, contacts, and team tasks.</Text>
      <FormField label="Email" value={email} onChangeText={setEmail} placeholder="name@company.com" />
      <FormField label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" />
      <Pressable style={styles.button} onPress={onLogin}>
        <Text style={styles.buttonText}>{submitting ? 'Signing in...' : 'Sign In'}</Text>
      </Pressable>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginTop: 40 },
  subtitle: { color: colors.muted, marginBottom: 20 },
  button: { marginTop: 6, backgroundColor: colors.primary, borderRadius: 10, padding: 14 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '700' },
});
