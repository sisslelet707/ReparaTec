import React, { useState } from "react";
import { View, Text } from "react-native";
import { AVISOS } from "../datos";
import { colores, tarjeta, tituloSeccion } from "../tema";
import Boton from "../componentes/Boton";

export default function Estado({ orden, estado, cola, refrescar, cambiarEstado }) {
  const [leido, setLeido] = useState("");
  if (!orden) return <Text style={{ color: colores.gris }}>Primero elige un equipo en Mi equipo.</Text>;

  const leer = () => {
    try {
      setLeido(cola.dequeue());
    } catch (e) {
      setLeido("No hay avisos en la bandeja");
    }
    refrescar();
  };

  const idx = AVISOS.indexOf(estado);

  return (
    <View>
      <View style={tarjeta}>
        <Text style={tituloSeccion}>
          {orden.id} · {orden.equipo}
        </Text>
        {AVISOS.map((a, i) => {
          const hecho = i <= idx;
          return (
            <View key={a} style={{ flexDirection: "row", alignItems: "center", marginVertical: 5 }}>
              <View
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 13,
                  backgroundColor: hecho ? colores.vino : "#FFFFFF",
                  borderWidth: 2,
                  borderColor: hecho ? colores.vino : colores.borde,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 10,
                }}
              >
                <Text style={{ color: hecho ? "#FFFFFF" : colores.gris, fontSize: 12, fontWeight: "700" }}>
                  {hecho ? "✓" : i + 1}
                </Text>
              </View>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: i === idx ? "700" : "400",
                  color: hecho ? colores.texto : colores.gris,
                }}
              >
                {a}
              </Text>
            </View>
          );
        })}
      </View>

      <View style={tarjeta}>
        <Text style={tituloSeccion}>Bandeja de avisos ({cola.tamano()})</Text>
        <View style={{ backgroundColor: colores.vinoClaro, borderRadius: 10, padding: 10, marginBottom: 8 }}>
          <Text style={{ color: colores.texto }}>{cola.mostrar()}</Text>
        </View>
        <Text style={{ color: colores.gris, marginBottom: 8 }}>
          Siguiente en leerse: {cola.front() ?? "ninguno"}
        </Text>
        <Boton titulo="Leer siguiente aviso" onPress={leer} />
        {leido !== "" && (
          <Text style={{ marginTop: 10, fontWeight: "600", color: colores.vino }}>Último leído: {leido}</Text>
        )}
      </View>

      <View style={tarjeta}>
        <Text style={tituloSeccion}>Simular cambio del taller</Text>
        <View style={{ gap: 8 }}>
          {AVISOS.map((a) => (
            <Boton key={a} titulo={`Taller: ${a}`} tipo="suave" onPress={() => cambiarEstado(a)} />
          ))}
        </View>
      </View>
    </View>
  );
}