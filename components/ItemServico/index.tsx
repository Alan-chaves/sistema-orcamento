import { View, Text} from 'react-native';
import { styles } from './styles';
import { StatusOrcamento } from '../../types/StatusOrcamento';

export interface ItemServico {
  id: string;
  // Identificador único do item.
  // Pode ser gerado com Date.now() ou uuid.
  // Serve para diferenciar cada item na lista.
  titulo: string;

  descricao: string;
  // Nome ou descrição do serviço prestado.
  // Exemplo: "Instalação de sistema", "Manutenção preventiva".
  status: StatusOrcamento;

  preco: number;
  // Valor unitário do serviço.
  // Exemplo: 150.00 (valor em reais).
}

type Pros = {
  data: ItemServico;
};

export function Item({ data }: Pros) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.titulo}>{data?.titulo}</Text>
        <Text style={styles.description}>{data?.descricao}</Text>
      </View>
      <View>
        <Text style={styles.status}>{data?.status}</Text>
        <Text style={styles.preco}>R$: {data?.preco}</Text>
      </View>
    </View>
  );
}
