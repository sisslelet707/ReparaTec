import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import FilaNodos from "../components/FilaNodos";

// Muestra la guia de desarme como nodos y, debajo, la guia de armado (mostrarAlReves).
export default function GuiasScreen({ guias, idGuia, setIdGuia, texto, setTexto }) {
  const ids = [...guias.keys()];
  const actual = guias.has(idGuia) ? idGuia : ids[0];
  const guia = actual ? guias.get(actual) : null;

  return (
    <ScrollView style={styles.contenedor}>
      <View style={styles.selector}>
        {ids.map((id) => (
          <TouchableOpacity
            key={id}
            onPress={() => setIdGuia(id)}
            style={[styles.chip, id === actual && styles.chipActivo]}
          >
            <Text style={id === actual ? styles.chipTextoActivo : styles.chipTexto}>{id}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {guia ? (
        <>
          <Text style={styles.modelo}>
            {guia.modelo} - {guia.lista.contarRecursivo()} pasos (contarRecursivo)
          </Text>
          <FilaNodos titulo="Guia de desarme" pasos={guia.lista.mostrar()} />
          <FilaNodos titulo="Guia de armado (mostrarAlReves)" pasos={guia.lista.mostrarAlReves()} />
        </>
      ) : (
        <Text style={styles.vacio}>No hay guias. Pega el contenido de guias.txt abajo.</Text>
      )}

      <Text style={styles.subtitulo}>Contenido de guias.txt</Text>
      <TextInput
        style={styles.input}
        multiline
        value={texto}
        onChangeText={setTexto}
        autoCapitalize="none"
        autoCorrect={false}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#fff", padding: 16 },
  selector: { flexDirection: "row", marginBottom: 12 },
  chip: { borderWidth: 1, borderColor: "#999", borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6, marginRight: 8 },
  chipActivo: { backgroundColor: "#333", borderColor: "#333" },
  chipTexto: { color: "#333" },
  chipTextoActivo: { color: "#fff" },
  modelo: { fontSize: 16, marginBottom: 12 },
  vacio: { color: "#888", marginBottom: 12 },
  subtitulo: { fontWeight: "bold", marginTop: 8, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
    minHeight: 160,
    fontSize: 11,
    textAlignVertical: "top",
    marginBottom: 32,
  },
});