import { useState } from "react";
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import GuiasScreen from "./src/screens/GuiasScreen";
import GuiaArmadoScreen from "./src/screens/GuiaArmadoScreen";
import PruebasScreen from "./src/screens/PruebasScreen";

const PANTALLAS = [
  { nombre: "Guias", componente: GuiasScreen },
  { nombre: "Armado", componente: GuiaArmadoScreen },
  { nombre: "Pruebas", componente: PruebasScreen },
];

export default function App() {
  const [actual, setActual] = useState(0);
  const Pantalla = PANTALLAS[actual].componente;

  return (
    <SafeAreaView style={styles.contenedor}>
      <StatusBar style="auto" />
      <View style={styles.menu}>
        {PANTALLAS.map((p, i) => (
          <TouchableOpacity key={p.nombre} onPress={() => setActual(i)} style={styles.boton}>
            <Text style={i === actual ? styles.activo : styles.inactivo}>{p.nombre}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Pantalla />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#fff", paddingTop: 32 },
  menu: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#ddd" },
  boton: { flex: 1, padding: 12, alignItems: "center" },
  activo: { fontWeight: "bold", color: "#000" },
  inactivo: { color: "#888" },
});
