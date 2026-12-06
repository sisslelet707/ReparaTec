import React, { useState } from "react";
import { View, Text, Button, ScrollView, StyleSheet} from "react-native";
import MiEquipo from "./src/pantallas/MiEquipo";
import { Nodo } from "./src/estructuras/Nodo";
import { PilaEnlazada } from "./src/estructuras/PilaEnlazada";
import { ColaEnlazada } from "./src/estructuras/ColaEnlazada";
import Estado from "./src/pantallas/Estado";
import Cotizacion from "./src/pantallas/Cotizacion";
import Historial from "./src/pantallas/Historial";
import Pruebas from "./src/pantallas/Pruebas";

export default function App() {
  //Historial de pantallas: PilaEnlazada propia
  const [pila] =useState(() => {
    const p= new PilaEnlazada();
    p.push("MiEquipo");
    return p;
  });

  //Bandeja de avisos: ColaEnlazada propia
  const [cola] =useState (() => {
    const c = new ColaEnlazada();
    c.enqueue("Recebido");
    c.enqueue("En diagnotico");
    return c;
  });

  const [pantalla, setPantalla] = useState("MiEquipo");
  const [decisiones, setDecisiones] = useState([]);
  const [, setVersion] = useState(0);
  const refrescar = () => setVersion((v) => v+1); // vualve a dibujar tras cambiar la cola 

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

  const agregarDecision = (texto) => setDecisiones((d) => [...d, texto]);

  return (
    <View style={s.cont}>
      <Text style={s.titulo}>ReparaTec · {pantalla}</Text>
      <Text style={s.mini}>Pila de pantallas: {pila.mostrar()}</Text>
      <Text style={s.mini}>Avisos en bandeja: {cola.tamano()}</Text>

      <ScrollView style={{ flex: 1, marginVertical: 10 }}>
        {pantalla === "MiEquipo" && <MiEquipo ir={ir} />}
        {pantalla === "Estado" && <Estado cola={cola} refrescar={refrescar} />}
        {pantalla === "Cotizacion" && (
          <Cotizacion cola={cola} refrescar={refrescar} agregarDecision={agregarDecision} />
        )}
        {pantalla === "Historial" && <Historial decisiones={decisiones} />}
        {pantalla === "Pruebas" && <Pruebas />}
      </ScrollView>

      <Button title="← Atrás" onPress={atras} disabled={pila.tamano() <= 1} />
    </View>
  );
}

const s = StyleSheet.create({
  cont: { flex: 1, paddingTop: 50, padding: 16, backgroundColor: "#fff"},
  titulo: { fontSize: 22, fontWight:"bold"},
  mini: { fontSize: 12, color: "#555"},
});