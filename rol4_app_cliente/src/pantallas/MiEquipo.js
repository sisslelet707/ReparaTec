import React, { useState} from "react";
import { View, Text, Button, TextInput } from "react-native";
import { ORDENES_EJEMPLO, BITACORA_EJEMPLO } from "../datos";

export default function MiEquipo({ ir, ordenes, orden, elegirOrden, importar }) {
  const [txtO, setTxtO] = useState(ORDENES_EJEMPLO);
  const [txtB, setTxtB] = useState(BITACORA_EJEMPLO);
  const caja = { borderWidth: 1, borderColor: "#aaa", padding: 6, minHeight: 70, marginVertical: 6 };
  return (
    <View>
     <Text style={{ fontWeight: "bold" }}>Importar ordenes_servicio.txt</Text>
    <TextInput style={caja} multiline value={txtO} onChangeText={setTxtO} />
    <Text style={{ fontWeight: "bold" }}>Importar bitacora_tecnico.txt</Text>
    <TextInput style={caja} multiline value={txtB} onChangeText={setTxtB} />
    <Button title="Importar archivos" onPress={() => importar(txtO, txtB)} />

    <Text style={{ fontWeight: "bold", marginTop: 14 }}>Elige tu equipo ({ordenes.length})</Text>
    <View style={{ gap: 6, marginTop: 6 }}>
      {ordenes.map((o) => (
        <Button
          key={o.id}
          title={`${o.id} · ${o.cliente} · ${o.equipo}`}
          color={orden && orden.id === o.id ? "green" : undefined}
          onPress={() => elegirOrden(o.id)}
        />
      ))}
    </View>

    {orden && (
      <View style={{ marginTop: 14, gap: 8 }}>
        <Text style={{ fontSize: 16 }}>
          {orden.cliente} · {orden.equipo} ({orden.tipo})
        </Text>
        <Button title="Ver Estado" onPress={() => ir("Estado")} />
        <Button title="Ver Cotización" onPress={() => ir("Cotizacion")} />
        <Button title="Ver Historial" onPress={() => ir("Historial")} />
      </View>
    )}
    <View style={{ marginTop: 14 }}>
      <Button title="Pruebas y Big O" onPress={() => ir("Pruebas")} />
    </View>
    </View>
  );
}