import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function FiltroTela({ voltar, aplicar }) {
  const [status, setStatus] = useState("Todos");
  const [ordem, setOrdem] = useState("titulo");

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Filtrar</Text>

      <Text style={styles.subtitulo}>Status</Text>
      {["Todos", "Rascunho", "Enviado", "Aprovado", "Recusado"].map((s) => (
        <TouchableOpacity key={s} onPress={() => setStatus(s)}>
          <Text>{status === s ? "● " : "○ "} {s}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.subtitulo}>Ordenar</Text>
      {["titulo", "valor"].map((o) => (
        <TouchableOpacity key={o} onPress={() => setOrdem(o)}>
          <Text>{ordem === o ? "● " : "○ "} {o}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.botao} onPress={() => aplicar(status, ordem)}>
        <Text style={{ color: "#fff" }}>Aplicar</Text>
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
  titulo: { fontSize: 20, fontWeight: "bold" },
  subtitulo: { marginTop: 10, fontWeight: "bold" },
  botao: {
    backgroundColor: "#6C4DD9",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20
  }
});