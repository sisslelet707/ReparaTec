import React, { useState } from "react";
import { View, Text, Button } from "react-native";
import { AVISOS } from "../datos";

export default function Estado({cola, refrescar}) {
  const [leido, setLeido] = useState("");

  const leer = () => {
    try { setLeido(cola.dequeue()); }
    catch (e) { setLeido("No hay avisos en la bandeja");}
    refrescar();
  };

  return (
    <View>
    <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 8}} >
      Bandeja de avisos ({cola.tamano()})
    </Text>
     <Text style={{ marginVertical: 6 }}>{cola.mostrar()}</Text>
      <Text>Siguiente en leerse: {cola.front() ?? "ninguno"}</Text>
      <Button title="Leer siguiente aviso" onPress={leer} />
      {leido !== "" && <Text style={{ marginVertical: 8 }}>Último leído: {leido}</Text>}

      <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 16 }}>
        Simular aviso del taller
      </Text>
      <View style={{ gap: 6, marginTop: 6 }}>
        {AVISOS.map((a) => (
          <Button
            key={a}
            title={`Llega: ${a}`}
            onPress={() => { cola.enqueue(a); refrescar(); }}
          />
        ))}
     </View>
  </View>
      );
}