import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container:{
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 12
  },
  titulo:{
    fontSize: 30,
    fontWeight: '600',
    color: '#6A46EB'
  },
  descricao:{
    color: '#676767'
  },
  botao:{
    backgroundColor: '#6A46EB',
    borderRadius: 40
  },
  textBotao:{
    color: '#FAFAFA',
    fontSize: 15,
    fontWeight: '700',
    padding: 18
  }
})