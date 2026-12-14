import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, Image, StatusBar } from "react-native";
import { PilaEnlazada } from "./src/estructuras/PilaEnlazada";
import { ColaEnlazada } from "./src/estructuras/ColaEnlazada";
import { parsear, ORDENES_EJEMPLO, BITACORA_EJEMPLO, AVISOS } from "./src/datos";
import { colores } from "./src/tema";
import Boton from "./src/componentes/Boton";
import MiEquipo from "./src/pantallas/MiEquipo";
import Estado from "./src/pantallas/Estado";
import Cotizacion from "./src/pantallas/Cotizacion";
import Historial from "./src/pantallas/Historial";
import Pruebas from "./src/pantallas/Pruebas";

const NOMBRES = {
  MiEquipo: "Mi equipo",
  Estado: "Estado",
  Cotizacion: "Cotización",
  Historial: "Historial",
  Pruebas: "Pruebas y Big O",
};

export default function App() {
  const [pila] = useState(() => {
    const p = new PilaEnlazada();
    p.push("MiEquipo");
    return p;
  });
  const [cola] = useState(() => new ColaEnlazada());

  const [pantalla, setPantalla] = useState("MiEquipo");
  const [ordenes, setOrdenes] = useState(parsear(ORDENES_EJEMPLO));
  const [bitacora, setBitacora] = useState(parsear(BITACORA_EJEMPLO));
  const [ordenId, setOrdenId] = useState(null);
  const [estados, setEstados] = useState({});
  const [decisiones, setDecisiones] = useState([]);
  const [, setVersion] = useState(0);
  const refrescar = () => setVersion((v) => v + 1);

  const orden = ordenes.find((o) => o.id === ordenId) ?? null;
  const estado = orden ? estados[orden.id] ?? orden.estado : null;

  const ir = (nombre) => {
    pila.push(nombre);
    setPantalla(nombre);
  };
  const atras = () => {
    if (pila.tamano() > 1) {
      pila.pop();
      setPantalla(pila.peek());
    }
  };

  const importar = (txtOrdenes, txtBitacora) => {
    setOrdenes(parsear(txtOrdenes));
    setBitacora(parsear(txtBitacora));
    setOrdenId(null);
    setEstados({});
    setDecisiones([]);
    while (!cola.estaVacia()) cola.dequeue();
    refrescar();
  };

  const elegirOrden = (id) => {
    const o = ordenes.find((x) => x.id === id);
    while (!cola.estaVacia()) cola.dequeue();
    const hasta = Math.max(AVISOS.indexOf(o.estado), 0);
    for (let i = 0; i <= hasta; i++) cola.enqueue(`${o.id}: ${AVISOS[i]}`);
    setOrdenId(id);
    refrescar();
  };

  const cambiarEstado = (nuevo) => {
    if (!orden) return;
    setEstados((e) => ({ ...e, [orden.id]: nuevo }));
    cola.enqueue(`${orden.id}: ${nuevo}`);
    refrescar();
  };

  const agregarDecision = (texto) => setDecisiones((d) => [...d, texto]);

  return (
    <View style={s.cont}>
      <StatusBar barStyle="light-content" />

      <View style={s.encabezado}>
        <View style={s.fila}>
          <Image source={require("./assets/logo.png")} style={s.logo} resizeMode="contain" />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={s.marca}>ReparaTec</Text>
            <Text style={s.pantallaActual}>{NOMBRES[pantalla]}</Text>
          </View>
          <View style={s.badge}>
            <Text style={s.badgeNum}>{cola.tamano()}</Text>
            <Text style={s.badgeTxt}>avisos</Text>
          </View>
        </View>
        <Text style={s.pila}>Pila de pantallas: {pila.mostrar()}</Text>
      </View>

      <ScrollView style={s.cuerpo} contentContainerStyle={{ padding: 16, paddingBottom: 24 }}>
        {pantalla === "MiEquipo" && (
          <MiEquipo ir={ir} ordenes={ordenes} orden={orden} elegirOrden={elegirOrden} importar={importar} />
        )}
        {pantalla === "Estado" && (
          <Estado orden={orden} estado={estado} cola={cola} refrescar={refrescar} cambiarEstado={cambiarEstado} />
        )}
        {pantalla === "Cotizacion" && (
          <Cotizacion orden={orden} cambiarEstado={cambiarEstado} agregarDecision={agregarDecision} />
        )}
        {pantalla === "Historial" && (
          <Historial orden={orden} bitacora={bitacora} decisiones={decisiones} />
        )}
        {pantalla === "Pruebas" && <Pruebas />}
      </ScrollView>

      <View style={s.pie}>
        <Boton titulo="← Atrás" tipo="secundario" onPress={atras} deshabilitado={pila.tamano() <= 1} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  cont: { flex: 1, backgroundColor: colores.fondo },
  encabezado: {
    backgroundColor: colores.vino,
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  fila: { flexDirection: "row", alignItems: "center" },
  logo: { width: 56, height: 56, borderRadius: 14 },
  marca: { fontSize: 22, fontWeight: "800", color: "#FFFFFF" },
  pantallaActual: { fontSize: 14, color: "#F3C9D4", marginTop: 2 },
  badge: {
    backgroundColor: colores.vinoOscuro,
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  badgeNum: { color: "#FFFFFF", fontSize: 18, fontWeight: "800" },
  badgeTxt: { color: "#F3C9D4", fontSize: 10 },
  pila: { marginTop: 10, fontSize: 11, color: "#F3C9D4" },
  cuerpo: { flex: 1 },
  pie: {
    padding: 12,
    paddingBottom: 20,
    backgroundColor: colores.fondo,
    borderTopWidth: 1,
    borderTopColor: colores.borde,
  },
});