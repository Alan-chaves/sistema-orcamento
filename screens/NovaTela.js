import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from "react-native";

export default function NovaTela({ voltar, adicionar }) {
  const [titulo, setTitulo] = useState("");
  const [cliente, setCliente] = useState("");
  const [valor, setValor] = useState("");
  const [status, setStatus] = useState("Rascunho");

  const statusList = ["Rascunho", "Enviado", "Aprovado", "Recusado"];

  function salvar() {
    if (!titulo || !cliente || !valor) return;

    adicionar({
      id: Date.now().toString(),
      titulo,
      cliente,
      valor,
      status
    });

    voltar();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Novo Orçamento</Text>

      <TextInput style={styles.input} placeholder="Título" value={titulo} onChangeText={setTitulo} />
      <TextInput style={styles.input} placeholder="Cliente" value={cliente} onChangeText={setCliente} />
      <TextInput style={styles.input} placeholder="Valor" value={valor} onChangeText={setValor} />

      <Text style={styles.subtitulo}>Status</Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {statusList.map((s) => (
          <TouchableOpacity
            key={s}
            onPress={() => setStatus(s)}
            style={[
              styles.statusBtn,
              status === s && { backgroundColor: "#6C4DD9" }
            ]}
          >
            <Text style={{ color: status === s ? "#fff" : "#000" }}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.botao} onPress={salvar}>
        <Text style={{ color: "#fff" }}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, { backgroundColor: "#F44336", marginTop: 10 }]}
        onPress={voltar}
      >
        <Text style={{ color: "#fff" }}>Cancelar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  subtitulo: { marginTop: 10, fontWeight: "bold" },
  input: {
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10
  },
  botao: {
    backgroundColor: "#6C4DD9",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20
  },
  statusBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: "#ddd",
    marginRight: 5,
    marginTop: 5
  }
});