import { ScrollView, View, Text, StyleSheet } from "react-native";

// Dibuja una lista de pasos como nodos conectados con flechas.
// "pasos" es un arreglo de objetos { num_paso, pieza, largo_tornillo_mm }.
export default function FilaNodos({ titulo, pasos }) {
  return (
    <View style={styles.bloque}>
      <Text style={styles.titulo}>{titulo}</Text>
      {pasos.length === 0 ? (
        <Text style={styles.vacio}>Lista vacia (cabeza = null)</Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator>
          <View style={styles.fila}>
            {pasos.map((p, i) => (
              <View key={i} style={styles.item}>
                <View style={styles.nodo}>
                  <Text style={styles.etiqueta}>
                    {i === 0 ? "cabeza" : i === pasos.length - 1 ? "cola" : " "}
                  </Text>
                  <Text style={styles.paso}>Paso {p.num_paso}</Text>
                  <Text style={styles.pieza}>{p.pieza}</Text>
                  <Text style={styles.tornillo}>
                    {p.largo_tornillo_mm > 0 ? `${p.largo_tornillo_mm} mm` : "sin tornillo"}
                  </Text>
                </View>
                <Text style={styles.flecha}>{i === pasos.length - 1 ? "null" : "→"}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bloque: { marginBottom: 16 },
  titulo: { fontSize: 16, fontWeight: "bold", marginBottom: 8 },
  vacio: { color: "#888" },
  fila: { flexDirection: "row", alignItems: "center" },
  item: { flexDirection: "row", alignItems: "center" },
  nodo: {
    width: 120,
    borderWidth: 2,
    borderColor: "#333",
    borderRadius: 8,
    padding: 8,
    backgroundColor: "#f6f8fa",
  },
  etiqueta: { fontSize: 10, color: "#0969da" },
  paso: { fontWeight: "bold" },
  pieza: { fontSize: 12 },
  tornillo: { fontSize: 11, color: "#666" },
  flecha: { fontSize: 20, marginHorizontal: 6, color: "#333" },
});