import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';

export function NovoServico() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.titulo}>Orçamentos</Text>
        <Text style={styles.descricao}>Voce tem 1 item em rascunho</Text>
      </View>
      <View>
      <TouchableOpacity style={styles.botao}>
      <Text style={styles.textBotao}>+ Novo</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
}
