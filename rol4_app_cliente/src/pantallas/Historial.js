import React from "react";
import { View, Text } from "react-native";
import { colores, tarjeta, tituloSeccion } from "../tema";

const normalizar = (s) => String(s ?? "").replace(/[^0-9]/g, "");

export default function Historial({ orden, bitacora, decisiones }) {
  const lista = Array.isArray(bitacora) ? bitacora : [];
  const piezas = lista.filter(
    (b) => !orden || b.orden_id === undefined || normalizar(b.orden_id) === normalizar(orden.id)
  );

  return (
    <View>
      <View style={tarjeta}>
        <Text style={tituloSeccion}>Decisiones</Text>
        {decisiones.length === 0 && <Text style={{ color: colores.gris }}>Sin decisiones aún</Text>}
        {decisiones.map((d, i) => (
          <Text key={i} style={{ marginVertical: 3, color: colores.texto }}>
            • {d}
          </Text>
        ))}
      </View>

      <View style={tarjeta}>
        <Text style={tituloSeccion}>Piezas registradas por el técnico</Text>
        {piezas.length === 0 && <Text style={{ color: colores.gris }}>Sin piezas registradas</Text>}
        {piezas.map((b, i) => (
          <View key={i} style={{ flexDirection: "row", alignItems: "center", marginVertical: 5 }}>
            <View
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: colores.vino,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 10,
              }}
            >
              <Text style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 12 }}>{b.posicion}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "600", color: colores.texto }}>
                {b.pieza} ({b.largo_tornillo} mm)
              </Text>
              <Text style={{ fontSize: 12, color: colores.gris }}>
                {b.equipo} · {b.accion}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}