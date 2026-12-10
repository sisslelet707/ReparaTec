import React, { useState } from "react";
import { View, Text, Button } from "react-native";
import { AVISOS } from "../datos";

export default function Estado({ orden, estado, cola, refrescar, cambiarEstado }) {
  const [leido, setLeido] = useState("");
  if (!orden) return <Text>Primero elige un equipo en Mi equipo.</Text>;

  const leer = () => {
    try { setLeido(cola.dequeue()); }
    catch (e) { setLeido("No hay avisos en la bandeja");}
    refrescar();
  };

  return (
    <View>
    <Text style={{ fontSize: 16, fontWeight: "bold" }}>{orden.id} · {orden.equipo}</Text>
      {AVISOS.map((a) => (
        <Text key={a} style={{ marginVertical: 2, fontWeight: a === estado ? "bold" : "normal" }}>
          {a === estado ? "➜ " : "    "}{a}
        </Text>
      ))}

     <Text style={{ marginVertical: 6 }}>{cola.mostrar()}</Text>
      <Text>Siguiente en leerse: {cola.front() ?? "ninguno"}</Text>
      <Button title="Leer siguiente aviso" onPress={leer} />
      {leido !== "" && <Text style={{ marginVertical: 8 }}>Último leído: {leido}</Text>}

      <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 16 }}>
        Simular aviso del taller
      </Text>
      <View style={{ gap: 6, marginTop: 6 }}>
        {AVISOS.map((a) => (
          <Button key={a} title={`Taller: ${a}`} onPress={() => cambiarEstado(a)} />
  
        ))}
     </View>
  </View>
      );
}