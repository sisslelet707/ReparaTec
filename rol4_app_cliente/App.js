import React, { useState } from "react";
import { View, Text, Button, ScrollView, StyleSheet, Image} from "react-native";
import MiEquipo from "./src/pantallas/MiEquipo";
import { Nodo } from "./src/estructuras/Nodo";
import { PilaEnlazada } from "./src/estructuras/PilaEnlazada";
import { ColaEnlazada } from "./src/estructuras/ColaEnlazada";
import Estado from "./src/pantallas/Estado";
import Cotizacion from "./src/pantallas/Cotizacion";
import Historial from "./src/pantallas/Historial";
import Pruebas from "./src/pantallas/Pruebas";
import { parsear, ORDENES_EJEMPLO, BITACORA_EJEMPLO, AVISOS } from "./src/datos";


export default function App() {
  //Historial de pantallas: PilaEnlazada propia
  const [pila] =useState(() => {
    const p= new PilaEnlazada();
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
  const refrescar = () => setVersion((v) => v+1); // vualve a dibujar tras cambiar la cola 
  const orden = ordenes.find((o) => o.id === ordenId) ?? null;
  const estado = orden ? estados[orden.id] ?? orden.estado : null;


  const ir = (nombre) =>{
    pila.push(nombre);
    setPantalla(nombre);
  };

  const atras = () => {
    if (pila.tamano() > 1){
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
      <Image
      source={require("./assets/logo.png")}
      style={s.logo}
      resizeMode="contain"
      />
      <Text style={s.titulo}>ReparaTec · {pantalla}</Text>
      <Text style={s.mini}>Pila de pantallas: {pila.mostrar()}</Text>
      <Text style={s.mini}>Avisos en bandeja: {cola.tamano()}</Text>

      <ScrollView style={{ flex: 1, marginVertical: 10 }}>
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

      <Button title="← Atrás" onPress={atras} disabled={pila.tamano() <= 1} />
    </View>
  );
}

const s = StyleSheet.create({
  cont: { flex: 1, paddingTop: 50, padding: 16, backgroundColor: "#fff"},
  logo: { width: 110, height:110, alignSelf: "center", borderRadius: 24, marginBottom:8 },
  titulo: { fontSize: 22, fontWeight:"bold"},
  mini: { fontSize: 12, color: "#555"},
});