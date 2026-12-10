import React from "react";
import { View, Text, Button } from "react-native";

const PRECIOS = { pantalla: 850, bateria: 400, software: 250};

export default function Cotizacion({ orden, cambiarEstado, agregarDecision }) {
  if (!orden) return <Text>Primero elige un equipo en Mi equipo.</Text>;
  const precio = PRECIOS[orden.tipo] ?? 0;

  const decidir = (aprobada) => {
  agregarDecision(`${orden.id}: cotización ${aprobada ? "APROBADA" : "RECHAZADA"} (L ${precio})`);
  if (aprobada) cambiarEstado("Listo para recoger");
  };

  return (
    <View>
     <Text style={{ fontSize: 16 }}>{orden.cliente} · {orden.equipo}</Text>
     <Text style={{ fontSize: 18, marginVertical: 10 }}>Cotización: L{precio}</Text>
      <View style={{ gap: 8 }}>
        <Button title="Aprobar" onPress={() => decidir(true)} />
        <Button title="Rechazar" color="red" onPress={() => decidir(false)} />
      </View>
    </View>
  );
  }
