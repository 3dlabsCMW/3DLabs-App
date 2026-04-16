import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../constants/theme';

export function PrimaryButton({ label, onPress, variant = 'primary' }: { label: string; onPress: () => void; variant?: 'primary' | 'danger' | 'ghost' }) {
  return (
    <Pressable onPress={onPress} style={[styles.btn, variant === 'danger' && styles.danger, variant === 'ghost' && styles.ghost]}>
      <Text style={[styles.text, variant === 'ghost' && styles.ghostText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: colors.primary, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, alignItems: 'center' },
  text: { color: '#fff', fontWeight: '600' },
  danger: { backgroundColor: colors.danger },
  ghost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.border },
  ghostText: { color: colors.text }
});
