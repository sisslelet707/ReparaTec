import { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import GuiasScreen from "./src/screens/GuiasScreen";
import GuiaArmadoScreen from "./src/screens/GuiaArmadoScreen";
import PruebasScreen from "./src/screens/PruebasScreen";
import BigOScreen from "./src/screens/BigOScreen";
import { GUIAS_EJEMPLO } from "./src/datos/guiasEjemplo";
import { parseGuias } from "./src/datos/guiasParser";

const NOMBRES = ["Guias", "Armado", "Pruebas", "Big O"];

export default function App() {
  const [actual, setActual] = useState(0);
  const [texto, setTexto] = useState(GUIAS_EJEMPLO.trim());
  const [idGuia, setIdGuia] = useState("G-001");
  const guias = useMemo(() => parseGuias(texto), [texto]);

  const props = { guias, idGuia, setIdGuia, texto, setTexto };

  return (
    <View style={styles.contenedor}>
      <StatusBar style="auto" />
      <View style={styles.menu}>
        {NOMBRES.map((nombre, i) => (
          <TouchableOpacity key={nombre} onPress={() => setActual(i)} style={styles.boton}>
            <Text style={i === actual ? styles.activo : styles.inactivo}>{nombre}</Text>
          </TouchableOpacity>
        ))}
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
  contenedor: { flex: 1, backgroundColor: "#fff", paddingTop: 40 },
  menu: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#ddd" },
  boton: { flex: 1, padding: 12, alignItems: "center" },
  activo: { fontWeight: "bold", color: "#000" },
  inactivo: { color: "#888" },
  pantalla: { flex: 1 },
  oculta: { display: "none" },
});