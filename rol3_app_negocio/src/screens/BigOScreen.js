import { useState } from "react";
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ejecutarExperimento } from "../pruebas/experimentoBigO";

const fmt = (v) => (v < 10 ? v.toFixed(2) : v.toFixed(1));

// Experimento Big O: tabla con tres tamanos de n, grafica de barras y explicacion.
export default function BigOScreen() {
  const [res, setRes] = useState(null);
  const [error, setError] = useState(null);
  const [corriendo, setCorriendo] = useState(false);

  const ejecutar = () => {
    setCorriendo(true);
    setError(null);
    setTimeout(() => {
      try {
        setRes(ejecutarExperimento());
      } catch (e) {
        setError(String(e));
      }
      setCorriendo(false);
    }, 50);
  };

  const maximo = res ? Math.max(...res.filas.flatMap((f) => f.tiempos)) : 1;

  return (
    <ScrollView style={styles.contenedor}>
      <Text style={styles.titulo}>Experimento Big O</Text>
      <Text style={styles.sub}>Tiempo promedio por operacion, en microsegundos (µs).</Text>

      <TouchableOpacity style={styles.boton} onPress={ejecutar} disabled={corriendo}>
        <Text style={styles.botonTexto}>{corriendo ? "Midiendo..." : "Ejecutar experimento"}</Text>
      </TouchableOpacity>
      {error && <Text style={styles.error}>Error: {error}</Text>}

      {res && (
        <>
          <Text style={styles.seccion}>Tabla</Text>
          <View style={styles.filaTabla}>
            <Text style={[styles.celda, styles.celdaNombre, styles.cab]}>Operacion</Text>
            <Text style={[styles.celda, styles.cab]}>Esp.</Text>
            {res.tamanos.map((n) => (
              <Text key={n} style={[styles.celda, styles.cab]}>n={n}</Text>
            ))}
            <Text style={[styles.celda, styles.cab]}>x{res.tamanos[res.tamanos.length - 1] / res.tamanos[0]}</Text>
          </View>
          {res.filas.map((f) => (
            <View key={f.nombre} style={styles.filaTabla}>
              <Text style={[styles.celda, styles.celdaNombre]}>{f.nombre}</Text>
              <Text style={styles.celda}>{f.esperado}</Text>
              {f.tiempos.map((t, i) => (
                <Text key={i} style={styles.celda}>{fmt(t)}</Text>
              ))}
              <Text style={styles.celda}>{f.razon.toFixed(1)}</Text>
            </View>
          ))}
          <Text style={styles.nota}>
            La ultima columna es tiempo(n mayor) / tiempo(n menor). Como n se multiplica por 4:
            si el tiempo no crece (razon de 1 o menos) es O(1); si crece casi 4 veces es O(n).
            En las O(1) los tiempos son tan pequenos que se mueven por ruido, por eso la razon
            puede salir menor que 1.
          </Text>

          <Text style={styles.seccion}>Grafica (misma escala para todas las barras)</Text>
          {res.filas.map((f) => (
            <View key={f.nombre} style={styles.grupo}>
              <Text style={styles.grupoTitulo}>{f.nombre} - {f.esperado}</Text>
              {f.tiempos.map((t, i) => (
                <View key={i} style={styles.barraFila}>
                  <Text style={styles.barraEtiqueta}>n={res.tamanos[i]}</Text>
                  <View
                    style={[
                      styles.barra,
                      { width: `${Math.max(1, (t / maximo) * 70)}%` },
                      f.esperado === "O(1)" ? styles.barraO1 : styles.barraOn,
                    ]}
                  />
                  <Text style={styles.barraValor}>{fmt(t)}</Text>
                </View>
              ))}
            </View>
          ))}
        </>
      )}

      <Text style={styles.seccion}>Explicacion</Text>
      <Text style={styles.texto}>
        O(1): agregarAlInicio y agregarAlFinal tardan lo mismo sin importar cuantos nodos haya,
        porque solo cambian punteros: cabeza en el primero y cola en el segundo (por eso la lista
        guarda la cola y no recorre nada).
      </Text>
      <Text style={styles.texto}>
        O(n): buscar, contarRecursivo y mostrarAlReves recorren los nodos uno por uno, asi que si
        n se multiplica por 4 el tiempo tambien. En el peor caso de buscar (el valor no existe) se
        visitan los n nodos. Las dos recursivas ademas apilan una llamada por nodo, es decir usan
        O(n) de memoria de pila.
      </Text>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#fff", padding: 16 },
  titulo: { fontSize: 18, fontWeight: "bold" },
  sub: { color: "#666", marginBottom: 12 },
  boton: { backgroundColor: "#333", borderRadius: 6, padding: 10, alignItems: "center", marginBottom: 12 },
  botonTexto: { color: "#fff" },
  error: { color: "#cf222e", marginBottom: 8 },
  seccion: { fontWeight: "bold", fontSize: 15, marginTop: 14, marginBottom: 6 },
  filaTabla: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#eee", paddingVertical: 4 },
  celda: { flex: 1, fontSize: 11 },
  celdaNombre: { flex: 2 },
  cab: { fontWeight: "bold" },
  nota: { fontSize: 11, color: "#666", marginTop: 6 },
  grupo: { marginBottom: 10 },
  grupoTitulo: { fontSize: 12, fontWeight: "bold", marginBottom: 2 },
  barraFila: { flexDirection: "row", alignItems: "center", marginBottom: 2 },
  barraEtiqueta: { width: 60, fontSize: 10, color: "#555" },
  barra: { height: 10, borderRadius: 3 },
  barraO1: { backgroundColor: "#1a7f37" },
  barraOn: { backgroundColor: "#0969da" },
  barraValor: { fontSize: 10, marginLeft: 6, color: "#555" },
  texto: { fontSize: 13, marginBottom: 8 },
});