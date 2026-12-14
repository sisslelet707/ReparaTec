import { useMemo } from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import { correrPruebas } from "../pruebas/pruebasLista";
import { COLORES, SOMBRA } from "../tema";

// Pantalla de pruebas: muestra la salida esperada al lado de la obtenida.
export default function PruebasScreen() {
  const resultados = useMemo(() => correrPruebas(), []);
  const aprobadas = resultados.filter((r) => r.ok).length;
  const grupos = [...new Set(resultados.map((r) => r.grupo))];

  return (
    <ScrollView style={styles.contenedor} contentContainerStyle={styles.contenido}>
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
  contenedor: { flex: 1, backgroundColor: COLORES.fondo },
  contenido: { padding: 16, paddingBottom: 40 },
  resumen: { fontSize: 20, fontWeight: "bold", color: COLORES.primarioOscuro, marginBottom: 14 },
  grupo: { backgroundColor: COLORES.tarjeta, borderRadius: 20, padding: 16, marginBottom: 14, ...SOMBRA },
  grupoTitulo: { fontSize: 16, fontWeight: "bold", marginBottom: 10, color: COLORES.primarioOscuro },
  fila: { marginBottom: 10, paddingLeft: 10, borderLeftWidth: 3, borderColor: COLORES.borde },
  ok: { color: COLORES.ok, fontWeight: "600" },
  fallo: { color: COLORES.error, fontWeight: "bold" },
  dato: { color: COLORES.textoSuave, fontSize: 12 },
});