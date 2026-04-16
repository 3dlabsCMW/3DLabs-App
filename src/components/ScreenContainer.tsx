import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../constants/theme';

export function ScreenContainer({ children, scroll = true, contentStyle }: { children: React.ReactNode; scroll?: boolean; contentStyle?: ViewStyle }) {
  if (!scroll) {
    return <SafeAreaView style={[styles.root, contentStyle]}>{children}</SafeAreaView>;
  }
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={[styles.scroll, contentStyle]}>{children}</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 16, gap: 12 }
});
