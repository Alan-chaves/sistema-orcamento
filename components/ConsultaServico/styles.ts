import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  consulta: {
    flexDirection: 'row',
    backgroundColor: '#E6E5E5',
    borderRadius: '20px',
    width: '80%',
    gap: 7,
    padding: 12,
  },
  inputConsulta: {
    fontSize: 15,
    fontWeight: '600',
  },
  configConsulta: {
    backgroundColor: '#E6E5E5',
    borderRadius: 20,
    padding: 12,
  },
  botao: {
    padding: 5
  }
});
