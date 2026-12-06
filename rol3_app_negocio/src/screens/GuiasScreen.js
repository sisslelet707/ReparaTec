import { View, Text, StyleSheet } from "react-native";

// Pantalla en blanco (Avance 1). Aqui se dibujaran los nodos de la guia de desarme.
export default function GuiasScreen() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Guias de desarme</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#fff", padding: 16 },
  titulo: { fontSize: 18, color: "#999" },
});