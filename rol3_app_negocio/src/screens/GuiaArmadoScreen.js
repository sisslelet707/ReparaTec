import { useEffect, useMemo, useState } from "react";
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from "react-native";

// Dibuja la pila de llamadas de mostrarAlReves, evento por evento.
export default function GuiaArmadoScreen({ guias, idGuia }) {
  const ids = [...guias.keys()];
  const actual = guias.has(idGuia) ? idGuia : ids[0];
  const guia = actual ? guias.get(actual) : null;

  const traza = useMemo(() => (guia ? guia.lista.trazaMostrarAlReves() : []), [guia]);
  const [evento, setEvento] = useState(0);
  useEffect(() => setEvento(0), [guia]);

  // Reconstruye la pila y la salida aplicando los primeros "evento" eventos.
  const pila = [];
  const salida = [];
  traza.slice(0, evento).forEach((e) => {
    if (e.accion === "entra" || e.accion === "base") {
      pila.push(e);
    } else {
      while (pila.length && pila[pila.length - 1].accion === "base") pila.pop();
      pila.pop();
      salida.push(e.valor);
    }
  });

  if (!guia) {
    return (
      <View style={styles.contenedor}>
        <Text style={styles.vacio}>No hay guia cargada. Ve a la pantalla Guias.</Text>
      </View>
    );
  }

  const terminado = evento >= traza.length;

  return (
    <ScrollView style={styles.contenedor}>
      <Text style={styles.titulo}>Pila de llamadas de mostrarAlReves</Text>
      <Text style={styles.sub}>{guia.modelo} - evento {evento} de {traza.length}</Text>

      <View style={styles.botones}>
        <TouchableOpacity
          style={[styles.boton, terminado && styles.botonOff]}
          disabled={terminado}
          onPress={() => setEvento(evento + 1)}
        >
          <Text style={styles.botonTexto}>Siguiente</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botonSec} onPress={() => setEvento(0)}>
          <Text>Reiniciar</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.seccion}>Pila (tope arriba)</Text>
      {pila.length === 0 ? (
        <Text style={styles.vacio}>Pila vacia</Text>
      ) : (
        [...pila].reverse().map((f, i) => (
          <View key={pila.length - i} style={[styles.marco, f.accion === "base" && styles.marcoBase]}>
            <Text style={styles.marcoTexto}>
              {f.accion === "base"
                ? "mostrarAlReves(null) -> caso base"
                : `mostrarAlReves(Paso ${f.valor.num_paso}: ${f.valor.pieza})`}
            </Text>
          </View>
        ))
      )}

      <Text style={styles.seccion}>Guia de armado construida</Text>
      {salida.length === 0 ? (
        <Text style={styles.vacio}>Todavia vacia</Text>
      ) : (
        salida.map((p, i) => (
          <Text key={i} style={styles.linea}>
            {i + 1}. Paso {p.num_paso}: {p.descripcion}
          </Text>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#fff", padding: 16 },
  titulo: { fontSize: 18, fontWeight: "bold" },
  sub: { color: "#666", marginBottom: 12 },
  vacio: { color: "#888", marginBottom: 8 },
  botones: { flexDirection: "row", marginBottom: 12 },
  boton: { backgroundColor: "#333", borderRadius: 6, paddingHorizontal: 16, paddingVertical: 8, marginRight: 8 },
  botonOff: { backgroundColor: "#aaa" },
  botonTexto: { color: "#fff" },
  botonSec: { borderWidth: 1, borderColor: "#999", borderRadius: 6, paddingHorizontal: 16, paddingVertical: 8 },
  seccion: { fontWeight: "bold", marginTop: 12, marginBottom: 6 },
  marco: { borderWidth: 2, borderColor: "#333", borderRadius: 6, padding: 8, marginBottom: 4, backgroundColor: "#f6f8fa" },
  marcoBase: { borderColor: "#cf222e", backgroundColor: "#fff5f5" },
  marcoTexto: { fontSize: 13 },
  linea: { marginBottom: 4 },
});