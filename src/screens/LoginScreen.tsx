import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { SimpleInput } from '../components/SimpleInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAuth } from '../hooks/useAuth';

export function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await signIn(email, password);
    } catch (e: any) {
      Alert.alert('Login failed', e?.message || 'Please try again.');
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.wrap}>
        <Text style={styles.title}>3DLabs Internal</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>
        <SimpleInput label="Email" value={email} onChangeText={setEmail} placeholder="you@company.com" />
        <SimpleInput label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" />
        <PrimaryButton label="Sign in" onPress={handleLogin} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 100, gap: 12 },
  title: { fontSize: 28, fontWeight: '700' },
  subtitle: { marginBottom: 8, opacity: 0.7 }
});
