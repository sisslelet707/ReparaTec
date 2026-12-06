import React from "react";
import { View, Text, Button } from "react-native";

export default function Historial({decisiones}) {
  return (
    <View>
     <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 8 }}>Decisiones</Text>
      {decisiones.length === 0 && <Text>Sin decisiones aún</Text>}
      {decisiones.map((d, i) => (
        <Text key={i} style={{ marginVertical: 3 }}>{d}</Text>
      ))}
    </View>
  );
}