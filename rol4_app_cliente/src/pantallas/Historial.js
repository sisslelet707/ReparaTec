import React from "react";
import { View, Text } from "react-native";

const normalizar = (s) => String(s ?? "").replace(/[^0-9]/g, "");

export default function Historial({ orden, bitacora, decisiones }) {
  const lista = Array.isArray(bitacora) ? bitacora : [];
  const piezas = lista.filter(
    (b) => !orden || b.orden_id === undefined || normalizar(b.orden_id) === normalizar(orden.id)
  );

  return (
    <View>
      <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 8 }}>Decisiones</Text>
      {decisiones.length === 0 && <Text>Sin decisiones aún</Text>}
      {decisiones.map((d, i) => (
        <Text key={i} style={{ marginVertical: 3 }}>{d}</Text>
      ))}

      <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 14 }}>
        Piezas registradas por el técnico
      </Text>
      {piezas.length === 0 && <Text>Sin piezas registradas</Text>}
      {piezas.map((b, i) => (
        <Text key={i} style={{ marginVertical: 3 }}>
          {b.posicion}. {b.pieza} ({b.largo_tornillo} mm) · {b.equipo} · {b.accion}
        </Text>
      ))}
    </View>
  );
}