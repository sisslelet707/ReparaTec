import { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import GuiasScreen from "./src/screens/GuiasScreen";
import GuiaArmadoScreen from "./src/screens/GuiaArmadoScreen";
import PruebasScreen from "./src/screens/PruebasScreen";
import BigOScreen from "./src/screens/BigOScreen";
import { GUIAS_EJEMPLO } from "./src/datos/guiasEjemplo";
import { parseGuias } from "./src/datos/guiasParser";
import { COLORES } from "./src/tema";

const NOMBRES = ["Guias", "Armado", "Pruebas", "Big O"];

export default function App() {
  const [actual, setActual] = useState(0);
  const [texto, setTexto] = useState(GUIAS_EJEMPLO.trim());
  const [idGuia, setIdGuia] = useState("G-001");
  const guias = useMemo(() => parseGuias(texto), [texto]);

  const props = { guias, idGuia, setIdGuia, texto, setTexto };

  return (
    <View style={styles.contenedor}>
      <StatusBar style="light" />
      <View style={styles.encabezado}>
        <Text style={styles.marca}>ReparaTec</Text>
        <Text style={styles.submarca}>App del negocio - Guias de reparacion</Text>
        <View style={styles.tabs}>
          {NOMBRES.map((nombre, i) => (
            <TouchableOpacity
              key={nombre}
              onPress={() => setActual(i)}
              style={[styles.tab, i === actual && styles.tabActiva]}
            >
              <Text style={i === actual ? styles.tabTextoActivo : styles.tabTexto}>{nombre}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Todas las pantallas quedan montadas y solo se oculta la inactiva,
          asi conservan su estado (por ejemplo el avance de la pila de llamadas). */}
      <View style={[styles.pantalla, actual !== 0 && styles.oculta]}>
        <GuiasScreen {...props} />
      </View>
      <View style={[styles.pantalla, actual !== 1 && styles.oculta]}>
        <GuiaArmadoScreen {...props} />
      </View>
      <View style={[styles.pantalla, actual !== 2 && styles.oculta]}>
        <PruebasScreen />
      </View>
      <View style={[styles.pantalla, actual !== 3 && styles.oculta]}>
        <BigOScreen />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: COLORES.fondo },
  encabezado: {
    backgroundColor: COLORES.primario,
    paddingTop: 44,
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  marca: { color: "#fff", fontSize: 24, fontWeight: "bold" },
  submarca: { color: COLORES.suave, fontSize: 12, marginBottom: 12 },
  tabs: {
    flexDirection: "row",
    backgroundColor: COLORES.primarioOscuro,
    borderRadius: 14,
    padding: 4,
  },
  tab: { flex: 1, paddingVertical: 8, alignItems: "center", borderRadius: 10 },
  tabActiva: { backgroundColor: "#fff" },
  tabTexto: { color: COLORES.suave, fontWeight: "600" },
  tabTextoActivo: { color: COLORES.primario, fontWeight: "bold" },
  pantalla: { flex: 1 },
  oculta: { display: "none" },
});