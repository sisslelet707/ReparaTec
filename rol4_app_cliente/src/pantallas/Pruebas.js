import React, { useState } from "react";
import { View, Text } from "react-native";
import { correrPruebas, correrExperimento } from "../pruebas";
import { colores, tarjeta, tituloSeccion } from "../tema";
import Boton from "../componentes/Boton";

export default function Pruebas() {
  const [filas, setFilas] = useState([]);
  const [exp, setExp] = useState([]);
  const [calculando, setCalculando] = useState(false);
  const [error, setError] = useState("");

  const correrBigO = () => {
    setError("");
    setExp([]);
    setCalculando(true);
    // setTimeout deja que la pantalla muestre "Calculando..." antes de medir
    setTimeout(() => {
      try {
        setExp(correrExperimento());
      } catch (e) {
        setError("Error: " + e.message);
      }
      setCalculando(false);
    }, 100);
  };

  const celda = { flex: 1, textAlign: "right", color: colores.texto, fontSize: 13 };
  const celdaEnc = { flex: 1, textAlign: "right", color: "#FFFFFF", fontWeight: "700", fontSize: 12 };

  return (
    <View>
      <View style={{ gap: 8, marginBottom: 12 }}>
        <Boton titulo="Correr pruebas" onPress={() => setFilas(correrPruebas())} />
        <Boton titulo="Correr experimento Big O" tipo="secundario" onPress={correrBigO} />
      </View>

      {calculando && (
        <View style={tarjeta}>
          <Text style={{ color: colores.vino, fontWeight: "600" }}>Calculando... espera unos segundos</Text>
        </View>
      )}

      {error !== "" && (
        <View style={tarjeta}>
          <Text style={{ color: colores.rojo }}>{error}</Text>
        </View>
      )}

      {exp.length > 0 && (
        <View style={tarjeta}>
          <Text style={tituloSeccion}>Experimento Big O (ms)</Text>
          <View style={{ flexDirection: "row", backgroundColor: colores.vino, borderRadius: 8, padding: 8 }}>
            <Text style={celdaEnc}>n</Text>
            <Text style={celdaEnc}>Cola</Text>
            <Text style={celdaEnc}>Pila</Text>
            <Text style={celdaEnc}>shift</Text>
          </View>
          {exp.map((e) => (
            <View
              key={e.n}
              style={{
                flexDirection: "row",
                padding: 8,
                borderBottomWidth: 1,
                borderBottomColor: colores.borde,
              }}
            >
              <Text style={celda}>{e.n}</Text>
              <Text style={celda}>{e.cola}</Text>
              <Text style={celda}>{e.pila}</Text>
              <Text style={celda}>{e.shift}</Text>
            </View>
          ))}
          <Text style={{ fontSize: 11, color: colores.gris, marginTop: 8 }}>
            shift = arreglo usando shift (solo para comparar). Cola y Pila = tus estructuras enlazadas.
          </Text>
        </View>
      )}

      {filas.length > 0 && (
        <View style={tarjeta}>
          <Text style={tituloSeccion}>
            Pruebas ({filas.filter((f) => f.ok).length}/{filas.length} correctas)
          </Text>
          {filas.map((f, i) => (
            <View key={i} style={{ marginVertical: 4 }}>
              <Text style={{ fontWeight: "700", color: f.ok ? colores.verde : colores.rojo }}>
                {f.ok ? "✔" : "✘"} {f.nombre}
              </Text>
              <Text style={{ fontSize: 12, color: colores.gris }}>
                esperado: {f.esperado} | obtenido: {f.obtenido}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
