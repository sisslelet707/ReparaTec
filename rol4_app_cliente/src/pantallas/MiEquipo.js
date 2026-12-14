import React, { useState } from "react";
import { View, Text, TextInput, Pressable, Platform } from "react-native";
import { ORDENES_EJEMPLO, BITACORA_EJEMPLO } from "../datos";
import { colores, tarjeta, tituloSeccion } from "../tema";
import Boton from "../componentes/Boton";

const FUENTE_MONO = Platform.select({ ios: "Menlo", android: "monospace", default: "monospace" });

// Cuenta las líneas que no están vacías ni empiezan con #
const contarRegistros = (texto) =>
  texto.split(/\r?\n/).filter((l) => l.trim() !== "" && !l.trim().startsWith("#")).length;

// Lee la primera línea con # para mostrar las columnas
const leerColumnas = (texto) => {
  const enc = texto.split(/\r?\n/).find((l) => l.trim().startsWith("#"));
  if (!enc) return [];
  return enc.replace("#", "").trim().split("|").map((c) => c.trim());
};

// Va fuera de MiEquipo para que el teclado no se cierre al escribir
function CajaArchivo({ nombre, valor, setValor }) {
  const [abierta, setAbierta] = useState(true);
  const columnas = leerColumnas(valor);

  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: colores.borde,
        borderRadius: 14,
        marginBottom: 14,
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
      }}
    >
      {/* Encabezado de la caja */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: colores.vinoClaro,
          paddingVertical: 10,
          paddingHorizontal: 12,
        }}
      >
        <View
          style={{
            backgroundColor: colores.vino,
            borderRadius: 6,
            paddingVertical: 2,
            paddingHorizontal: 6,
            marginRight: 8,
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 11, fontWeight: "800" }}>TXT</Text>
        </View>
        <Text style={{ flex: 1, fontWeight: "700", color: colores.vino, fontSize: 14 }}>{nombre}</Text>
        <View
          style={{
            backgroundColor: colores.vino,
            borderRadius: 10,
            paddingVertical: 3,
            paddingHorizontal: 9,
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 12, fontWeight: "700" }}>
            {contarRegistros(valor)} registros
          </Text>
        </View>
      </View>

      {/* Columnas detectadas */}
      {columnas.length > 0 && (
        <View style={{ paddingHorizontal: 12, paddingTop: 8 }}>
          <Text style={{ fontSize: 11, color: colores.gris }}>
            Columnas: {columnas.join(" · ")}
          </Text>
        </View>
      )}

      {/* Caja de texto */}
      {abierta && (
        <TextInput
          multiline
          value={valor}
          onChangeText={setValor}
          placeholder={`Pega aquí el contenido de ${nombre}`}
          placeholderTextColor={colores.gris}
          autoCapitalize="none"
          autoCorrect={false}
          style={{
            margin: 12,
            padding: 12,
            height: 180,
            textAlignVertical: "top",
            fontFamily: FUENTE_MONO,
            fontSize: 12.5,
            lineHeight: 19,
            color: colores.texto,
            backgroundColor: colores.fondo,
            borderWidth: 1,
            borderColor: colores.borde,
            borderRadius: 10,
          }}
        />
      )}

      {/* Mostrar / ocultar */}
      <Pressable
        onPress={() => setAbierta(!abierta)}
        style={{
          paddingVertical: 8,
          alignItems: "center",
          borderTopWidth: 1,
          borderTopColor: colores.borde,
        }}
      >
        <Text style={{ color: colores.vino, fontWeight: "600", fontSize: 13 }}>
          {abierta ? "Ocultar contenido ▲" : "Mostrar contenido ▼"}
        </Text>
      </Pressable>
    </View>
  );
}

export default function MiEquipo({ ir, ordenes, orden, elegirOrden, importar }) {
  const [txtO, setTxtO] = useState(ORDENES_EJEMPLO);
  const [txtB, setTxtB] = useState(BITACORA_EJEMPLO);
  const [mensaje, setMensaje] = useState("");

  return (
    <View>
      <View style={tarjeta}>
        <Text style={tituloSeccion}>Importar archivos</Text>
        <Text style={{ color: colores.gris, fontSize: 12, marginBottom: 12 }}>
          Pega el contenido de cada archivo y toca Importar.
        </Text>

        <CajaArchivo nombre="ordenes_servicio.txt" valor={txtO} setValor={setTxtO} />
        <CajaArchivo nombre="bitacora_tecnico.txt" valor={txtB} setValor={setTxtB} />

        <Boton titulo="Importar archivos" onPress={() => importar(txtO, txtB)} />
      </View>

      <View style={tarjeta}>
        <Text style={tituloSeccion}>Elige tu equipo ({ordenes.length})</Text>
        {ordenes.map((o) => {
          const activo = orden && orden.id === o.id;
          return (
            <Pressable
              key={o.id}
              onPress={() => elegirOrden(o.id)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                padding: 10,
                borderRadius: 12,
                marginBottom: 6,
                borderWidth: 1.5,
                borderColor: activo ? colores.vino : colores.borde,
                backgroundColor: activo ? colores.vinoClaro : "#FFFFFF",
              }}
            >
              <View
                style={{
                  backgroundColor: activo ? colores.vino : colores.vinoClaro,
                  borderRadius: 8,
                  paddingVertical: 4,
                  paddingHorizontal: 8,
                  marginRight: 10,
                }}
              >
                <Text style={{ color: activo ? "#FFFFFF" : colores.vino, fontWeight: "700", fontSize: 12 }}>
                  {o.id}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "600", color: colores.texto }}>{o.cliente}</Text>
                <Text style={{ fontSize: 12, color: colores.gris }}>
                  {o.equipo} · {o.tipo}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      {orden && (
        <View style={tarjeta}>
          <Text style={tituloSeccion}>
            {orden.cliente} · {orden.equipo}
          </Text>
          <View style={{ gap: 8 }}>
            <Boton titulo="Ver Estado" onPress={() => ir("Estado")} />
            <Boton titulo="Ver Cotización" onPress={() => ir("Cotizacion")} />
            <Boton titulo="Ver Historial" onPress={() => ir("Historial")} />
          </View>
        </View>
      )}

      <Boton titulo="Pruebas y Big O" tipo="suave" onPress={() => ir("Pruebas")} />
    </View>
  );
}