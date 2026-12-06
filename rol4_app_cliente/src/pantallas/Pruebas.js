import React, { useState } from "react";
import { View, Text, Button } from "react-native";
import { correrPruebas, correrExperimento } from "../pruebas";

export default function Pruebas() {
  const [filas, setFilas] = useState([]);
  const [exp, setExp] = useState([]);

  return (
    <View>
      <View style={{ gap: 8 }}>
        <Button title="Correr pruebas" onPress={() => setFilas(correrPruebas())} />
        <Button title="Correr experimento Big O" onPress={() => setExp(correrExperimento())} />
      </View>

      {filas.map((f, i) => (
        <View key={i} style={{ marginVertical: 4 }}>
          <Text style={{ fontWeight: "bold" }}>{f.ok ? "✔" : "✘"} {f.nombre}</Text>
          <Text>   esperado: {f.esperado} | obtenido: {f.obtenido}</Text>
        </View>
      ))}

      {exp.length > 0 && (
        <View style={{ marginTop: 12 }}>
          <Text style={{ fontWeight: "bold" }}>n | Cola (ms) | Pila (ms) | arreglo con shift (ms)</Text>
          {exp.map((e) => (
            <Text key={e.n}>{e.n} | {e.cola} | {e.pila} | {e.shift}</Text>
          ))}
        </View>
      )}
    </View>
  );
}