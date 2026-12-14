import React from "react";
import { Pressable, Text } from "react-native";
import { colores } from "../tema";

const TIPOS = {
  primario: { fondo: colores.vino, texto: "#FFFFFF", borde: colores.vino },
  secundario: { fondo: "#FFFFFF", texto: colores.vino, borde: colores.vino },
  suave: { fondo: colores.vinoClaro, texto: colores.vino, borde: colores.vinoClaro },
  exito: { fondo: colores.verde, texto: "#FFFFFF", borde: colores.verde },
  peligro: { fondo: "#FFFFFF", texto: colores.rojo, borde: colores.rojo },
};

export default function Boton({ titulo, onPress, tipo = "primario", deshabilitado = false }) {
  const t = TIPOS[tipo] ?? TIPOS.primario;
  return (
    <Pressable
      onPress={onPress}
      disabled={deshabilitado}
      style={({ pressed }) => ({
        backgroundColor: t.fondo,
        borderColor: t.borde,
        borderWidth: 1.5,
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 16,
        alignItems: "center",
        opacity: deshabilitado ? 0.4 : pressed ? 0.8 : 1,
      })}
    >
      <Text style={{ color: t.texto, fontWeight: "600", fontSize: 15 }}>{titulo}</Text>
    </Pressable>
  );
}