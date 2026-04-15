import { StyleSheet, Text, View } from 'react-native';

export function StatusChip({ value }: { value: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.text}>{value.replaceAll('_', ' ')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#e2e8f0',
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    color: '#334155',
    textTransform: 'capitalize',
  },
});
