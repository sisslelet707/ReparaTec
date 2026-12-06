import React from "react";
import { View, Text, Button } from "react-native";
import { ORDENES_EJEMPLO, parsear } from "../datos";

export default function MiEquipo({ir}) {
  const orden = parsear(ORDENES_EJEMPLO)[2]; 
  return (
    <View>
    <Text style={{ fontSize: 16, marginVertical: 6 }}>Cliente: {orden.cliente}</Text>
      <Text style={{ fontSize: 16, marginVertical: 6 }}>Equipo: {orden.equipo} ({orden.tipo})</Text>
      <Text style={{ fontSize: 16, marginVertical: 6 }}>Orden: {orden.id}</Text>
      <View style={{ gap: 8, marginTop: 12 }}>
      <Button title="Ver Estado" onPress={() => ir("Estado")} />
      <Button title="Ver Cotización" onPress={() => ir("Cotizacion")} />
      <Button title="Ver Historial" onPress={() => ir("Historial")} />
      <Button title="Pruebas y Big O" onPress={() => ir("Pruebas")} />
      </View>
    </View>
  );
}