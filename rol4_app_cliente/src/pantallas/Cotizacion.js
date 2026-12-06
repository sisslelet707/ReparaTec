import React from "react";
import { View, Text, Button } from "react-native";
import { ORDENES_EJEMPLO, parsear } from "../datos";

export default function Cotizacion({ cola, refrescar, agregarDecision}) {
  const orden = parsear(ORDENES_EJEMPLO)[2];

  const decidir = (aprobada) => {
    const texto = `${orden.id}: cotización ${aprobada ? "APROBADA" : "RECHAZADA"} (Q${orden.cotizacion})`;
    agregarDecision(texto);
    cola.enqueue(`${orden.id}: cotización ${aprobada ? "aprobada" : "rechazada"}`);
    refrescar();
  };

  return (
    <View>
     <Text style={{ fontSize: 18, marginVertical: 10 }}>Cotización: Q{orden.cotizacion}</Text>
      <View style={{ gap: 8 }}>
        <Button title="Aprobar" onPress={() => decidir(true)} />
        <Button title="Rechazar" color="red" onPress={() => decidir(false)} />
      </View>
    </View>
  );
}