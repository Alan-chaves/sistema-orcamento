import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 7,
    backgroundColor: '#E6E5E5',
    borderRadius: '8px',
    padding: 6,
  },
  description: {
    flex: 1,
    fontSize: 14,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '600',
  },
  status: {
    textAlign: 'right',
    fontSize: 14,
    fontWeight: '500',
    backgroundColor: '#BFF7BE',
    padding: 6,
    borderRadius:20
  },
  preco: {
    textAlign: 'right',
    fontSize: 14,
    fontWeight: '600',
  },
});
