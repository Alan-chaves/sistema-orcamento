import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert
} from "react-native";

import NovaTela from "./screens/NovaTela";
import FiltroTela from "./screens/FiltroTela";

export default function App() {
  const [tela, setTela] = useState("lista");
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [ordem, setOrdem] = useState("titulo");

  const [orcamentos, setOrcamentos] = useState([
    {
      id: "1",
      titulo: "Desenvolvimento de aplicativo de loja online",
      cliente: "Soluções Tecnológicas Beta",
      valor: "22300",
      status: "Aprovado",
    },
    {
      id: "2",
      titulo: "Consultoria em marketing digital",
      cliente: "Marketing Wizards",
      valor: "4000",
      status: "Rascunho",
    },
  ]);

  function adicionarOrcamento(novo) {
    setOrcamentos((prev) => [...prev, novo]);
  }

  function aplicarFiltro(status, ordemSelecionada) {
    setFiltro(status);
    setOrdem(ordemSelecionada);
    setTela("lista");
  }

  function limparFiltro() {
    setFiltro("Todos");
    setOrdem("titulo");
  }

  function excluirOrcamento(id) {
    Alert.alert("Excluir", "Deseja excluir?", [
      { text: "Cancelar" },
      {
        text: "Sim",
        onPress: () =>
          setOrcamentos((prev) => prev.filter((i) => i.id !== id)),
      },
    ]);
  }

  function duplicarOrcamento(item) {
    const novo = { ...item, id: Date.now().toString() };
    setOrcamentos((prev) => [...prev, novo]);
  }

  function alterarStatus(id) {
    const ordemStatus = ["Rascunho", "Enviado", "Aprovado", "Recusado"];

    setOrcamentos((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const i = ordemStatus.indexOf(item.status);
          return {
            ...item,
            status: ordemStatus[(i + 1) % ordemStatus.length],
          };
        }
        return item;
      })
    );
  }

  function corStatus(status) {
    switch (status) {
      case "Aprovado":
        return "#4CAF50";
      case "Enviado":
        return "#2196F3";
      case "Recusado":
        return "#F44336";
      default:
        return "#9E9E9E";
    }
  }

  const lista = orcamentos
    .filter(
      (i) =>
        i.titulo.toLowerCase().includes(busca.toLowerCase()) ||
        i.cliente.toLowerCase().includes(busca.toLowerCase())
    )
    .filter((i) => filtro === "Todos" || i.status === filtro)
    .sort((a, b) =>
      ordem === "titulo"
        ? a.titulo.localeCompare(b.titulo)
        : parseFloat(a.valor) - parseFloat(b.valor)
    );

  if (tela === "nova") {
    return (
      <NovaTela
        voltar={() => setTela("lista")}
        adicionar={adicionarOrcamento}
      />
    );
  }

  if (tela === "filtro") {
    return (
      <FiltroTela
        voltar={() => setTela("lista")}
        aplicar={aplicarFiltro}
      />
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.titulo}>Orçamentos</Text>

        <TouchableOpacity
          style={styles.botaoNovo}
          onPress={() => setTela("nova")}
        >
          <Text style={styles.textoBotao}>+ Novo</Text>
        </TouchableOpacity>
      </View>

      {/* FILTRO + LIMPAR */}
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10 }}>
        <TouchableOpacity
          style={styles.botaoNovo}
          onPress={() => setTela("filtro")}
        >
          <Text style={styles.textoBotao}>Filtrar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoLimpar} onPress={limparFiltro}>
          <Text style={styles.textoLimpar}>X</Text>
        </TouchableOpacity>
      </View>

      {/* BUSCA */}
      <TextInput
        style={styles.input}
        placeholder="Buscar..."
        value={busca}
        onChangeText={setBusca}
      />

      {/* LISTA */}
      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitulo}>{item.titulo}</Text>
              <Text style={styles.cliente}>{item.cliente}</Text>
            </View>

            <View style={{ alignItems: "flex-end" }}>
              <TouchableOpacity
                style={[
                  styles.status,
                  { backgroundColor: corStatus(item.status) },
                ]}
                onPress={() => alterarStatus(item.id)}
              >
                <Text style={styles.statusTexto}>{item.status}</Text>
              </TouchableOpacity>

              <Text style={styles.valor}>R$ {item.valor}</Text>

              <TouchableOpacity onPress={() => duplicarOrcamento(item)}>
                <Text style={{ color: "#6C4DD9", fontSize: 12 }}>
                  Duplicar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => excluirOrcamento(item.id)}>
                <Text style={{ color: "red", fontSize: 12 }}>
                  Excluir
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f4f4",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#6C4DD9",
  },
  botaoNovo: {
    backgroundColor: "#6C4DD9",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },
  botaoLimpar: {
    marginLeft: 10,
    backgroundColor: "#eee",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  textoLimpar: {
    color: "#F44336",
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 25,
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cliente: {
    color: "#666",
    marginTop: 5,
  },
  status: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 8,
  },
  statusTexto: {
    color: "#fff",
    fontWeight: "bold",
  },
  valor: {
    fontSize: 15,
    fontWeight: "bold",
  },
});