import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#222' },
  text: { fontSize: 16, color: '#555' },
  spacer: { height: 8 },
  row: {
    flexDirection: 'row',
    gap: 8,
  }
});
