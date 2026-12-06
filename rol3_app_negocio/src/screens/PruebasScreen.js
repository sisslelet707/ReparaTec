import { useMemo } from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import { correrPruebas } from "../pruebas/pruebasLista";

// Pantalla de pruebas: muestra la salida esperada al lado de la obtenida.
export default function PruebasScreen() {
  const resultados = useMemo(() => correrPruebas(), []);
  const aprobadas = resultados.filter((r) => r.ok).length;
  const grupos = [...new Set(resultados.map((r) => r.grupo))];

  return (
    <ScrollView style={styles.contenedor}>
      <Text style={styles.resumen}>
        {aprobadas} de {resultados.length} pruebas correctas
      </Text>
      {grupos.map((grupo) => (
        <View key={grupo} style={styles.grupo}>
          <Text style={styles.grupoTitulo}>{grupo}</Text>
          {resultados
            .filter((r) => r.grupo === grupo)
            .map((r, i) => (
              <View key={i} style={styles.fila}>
                <Text style={r.ok ? styles.ok : styles.fallo}>
                  {r.ok ? "OK  " : "FALLO  "}
                  {r.descripcion}
                </Text>
                <Text style={styles.dato}>Esperado: {JSON.stringify(r.esperado)}</Text>
                <Text style={styles.dato}>Obtenido: {JSON.stringify(r.obtenido)}</Text>
              </View>
            ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#fff", padding: 16 },
  resumen: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  grupo: { marginBottom: 16 },
  grupoTitulo: { fontSize: 16, fontWeight: "bold", marginBottom: 6, color: "#333" },
  fila: { marginBottom: 8, paddingLeft: 8, borderLeftWidth: 2, borderColor: "#ddd" },
  ok: { color: "#1a7f37" },
  fallo: { color: "#cf222e", fontWeight: "bold" },
  dato: { color: "#555", fontSize: 12 },
});