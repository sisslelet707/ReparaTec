import { ScrollView, View, Text, StyleSheet } from "react-native";
import { COLORES, SOMBRA } from "../tema";

// Dibuja una lista de pasos como nodos conectados con flechas.
// "pasos" es un arreglo de objetos { num_paso, pieza, descripcion, largo_tornillo_mm }.
export default function FilaNodos({ titulo, pasos, resaltado = null }) {
  return (
    <View style={styles.bloque}>
      <Text style={styles.titulo}>{titulo}</Text>
      {pasos.length === 0 ? (
        <Text style={styles.vacio}>Lista vacia (cabeza = null)</Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.fila}>
            {pasos.map((p, i) => {
              const marcado = p.num_paso === resaltado;
              return (
                <View key={i} style={styles.item}>
                  <View style={[styles.nodo, marcado && styles.nodoMarcado]}>
                    <View style={[styles.franja, marcado && styles.franjaMarcada]}>
                      <Text style={styles.franjaTexto}>Paso {p.num_paso}</Text>
                      {(i === 0 || i === pasos.length - 1) && (
                        <Text style={styles.pildora}>{i === 0 ? "cabeza" : "cola"}</Text>
                      )}
                    </View>
                    <View style={styles.cuerpo}>
                      <Text style={styles.pieza} numberOfLines={2}>{p.pieza}</Text>
                      <Text style={styles.descripcion} numberOfLines={3}>{p.descripcion}</Text>
                      <Text style={styles.tornillo}>
                        {p.largo_tornillo_mm > 0 ? `Tornillo ${p.largo_tornillo_mm} mm` : "Sin tornillo"}
                      </Text>
                    </View>
                  </View>
                  {i === pasos.length - 1 ? (
                    <View style={styles.nulo}>
                      <Text style={styles.nuloTexto}>null</Text>
                    </View>
                  ) : (
                    <View style={styles.conector}>
                      <View style={styles.linea} />
                      <Text style={styles.punta}>▶</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bloque: { marginBottom: 4 },
  titulo: { fontSize: 15, fontWeight: "bold", color: COLORES.primarioOscuro, marginBottom: 10 },
  vacio: { color: COLORES.textoSuave },
  fila: { flexDirection: "row", alignItems: "center", paddingVertical: 4, paddingRight: 8 },
  item: { flexDirection: "row", alignItems: "center" },
  nodo: {
    width: 160,
    minHeight: 150,
    borderRadius: 16,
    backgroundColor: COLORES.tarjeta,
    borderWidth: 2,
    borderColor: COLORES.borde,
    overflow: "hidden",
    ...SOMBRA,
  },
  nodoMarcado: { borderColor: COLORES.resaltado, backgroundColor: COLORES.resaltadoFondo },
  franja: {
    backgroundColor: COLORES.primario,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  franjaMarcada: { backgroundColor: COLORES.resaltado },
  franjaTexto: { color: "#fff", fontWeight: "bold" },
  pildora: {
    color: COLORES.primarioOscuro,
    backgroundColor: COLORES.suave,
    fontSize: 10,
    fontWeight: "bold",
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: "hidden",
  },
  cuerpo: { padding: 10 },
  pieza: { fontWeight: "bold", fontSize: 14, color: COLORES.texto, marginBottom: 4 },
  descripcion: { fontSize: 11, color: COLORES.textoSuave, marginBottom: 8 },
  tornillo: {
    alignSelf: "flex-start",
    fontSize: 11,
    color: COLORES.primario,
    backgroundColor: COLORES.suave,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    overflow: "hidden",
  },
  conector: { flexDirection: "row", alignItems: "center", marginHorizontal: 4 },
  linea: { width: 18, height: 3, backgroundColor: COLORES.acento, borderRadius: 2 },
  punta: { color: COLORES.acento, fontSize: 14, marginLeft: -2 },
  nulo: {
    marginLeft: 8,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: COLORES.borde,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  nuloTexto: { color: COLORES.textoSuave, fontWeight: "bold" },
});