import { View, TouchableOpacity} from 'react-native';
import { TextInput} from 'react-native';
import { styles } from './styles';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export function Consulta({ ...rest }) {
  return (
    <View style={styles.container}>
      <View style={styles.consulta}>
        <Feather name="search" size={24} color="black" />
        <TextInput
          style={styles.inputConsulta}
          placeholder="Título ou cliente"
          placeholderTextColor="#888"
          {...rest}
        />
      </View>
      <View style={styles.configConsulta}>
        <TouchableOpacity
          style={styles.botao}
          onPress={() => console.log('Clicou!')}>
          <FontAwesome6 name="sliders" size={20} color="#6A46EB" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
