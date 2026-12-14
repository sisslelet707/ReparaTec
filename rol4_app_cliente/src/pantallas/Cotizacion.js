import React, { useState } from "react";
import { View, Text } from "react-native";
import { colores, tarjeta, tituloSeccion } from "../tema";
import Boton from "../componentes/Boton";

const PRECIOS = { pantalla: 850, bateria: 400, software: 250 };

export default function Cotizacion({ orden, cambiarEstado, agregarDecision }) {
  const [mensaje, setMensaje] = useState("");
  if (!orden) return <Text style={{ color: colores.gris }}>Primero elige un equipo en Mi equipo.</Text>;
  const precio = orden.cotizacion ?? PRECIOS[orden.tipo] ?? 0;

  const decidir = (aprobada) => {
    agregarDecision(`${orden.id}: cotización ${aprobada ? "APROBADA" : "RECHAZADA"} (L ${precio})`);
    setMensaje(aprobada ? "Cotización aprobada. Te avisaremos cuando esté listo." : "Cotización rechazada.");
    if (aprobada) cambiarEstado("Listo para recoger");
  };

  return (
    <View>
      <View style={tarjeta}>
        <Text style={tituloSeccion}>Tu equipo</Text>
        <Text style={{ fontSize: 16, fontWeight: "600", color: colores.texto }}>{orden.cliente}</Text>
        <Text style={{ color: colores.gris }}>
          {orden.equipo} · {orden.tipo}
        </Text>
      </View>

      <View style={[tarjeta, { alignItems: "center" }]}>
        <Text style={tituloSeccion}>Total de la cotización</Text>
        <Text style={{ fontSize: 40, fontWeight: "800", color: colores.vino }}>L {precio}</Text>
      </View>

      <View style={{ gap: 8 }}>
        <Boton titulo="Aprobar" onPress={() => decidir(true)} />
        <Boton titulo="Rechazar" tipo="peligro" onPress={() => decidir(false)} />
      </View>

      {mensaje !== "" && (
        <View style={{ backgroundColor: colores.vinoClaro, borderRadius: 12, padding: 12, marginTop: 12 }}>
          <Text style={{ color: colores.vino, fontWeight: "600" }}>{mensaje}</Text>
        </View>
      )}
    </View>
  );
}