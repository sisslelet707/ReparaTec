import { View, Text, StyleSheet } from "react-native";

// Pantalla en blanco (Avance 1). Aqui se mostrara la guia de armado generada con mostrarAlReves().
export default function GuiaArmadoScreen() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Guia de armado</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#fff", padding: 16 },
  titulo: { fontSize: 18, color: "#999" },
});