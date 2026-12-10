// Convierte texto "col1|col2" (primera línea con #) en un arreglo de objetos
export function parsear(texto) {
   const lineas = texto.split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== "");
  if (lineas.length === 0) return [];
  const columnas = lineas[0].replace("#", "").trim().split("|").map((c) => c.trim());
  return lineas.slice(1).map((linea) => {
    const celdas = linea.split("|");
    const obj = {};
    columnas.forEach((c, i) => (obj[c] = (celdas[i] ?? "").trim()));
    return obj;
  });
}

export const AVISOS = ["Recibido", "En diagnóstico", "Cotización lista", "Listo para recoger"];

export const ORDENES_EJEMPLO = `# id|cliente|equipo|tipo|estado|hora_recibido
O-001|Carlos Mejía|Samsung A14|pantalla|Recibido|08:05
O-002|Karla Reyes|iPhone 11|bateria|Recibido|08:12
O-003|José Martínez|Xiaomi Redmi 10|software|Recibido|08:20
O-004|Lucía Flores|Motorola G22|pantalla|Recibido|08:31
O-005|Marvin Castillo|Huawei Y9|bateria|Recibido|08:40
O-006|Daniela Ordóñez|Samsung A32|software|Recibido|09:02
O-007|Wilmer Padilla|iPhone XR|pantalla|Recibido|09:15
O-008|Gabriela Zelaya|Tecno Spark 8|bateria|Recibido|09:28`;

export const BITACORA_EJEMPLO = `# orden_id|equipo|pieza|largo_tornillo|posicion|accion
OS001|Samsung A54|Pantalla|2.5|1|Retirada
OS001|Samsung A54|Bateria|1.5|2|Retirada
OS001|Samsung A54|Camara|2.0|3|Retirada
OS002|iPhone 13|Pantalla|2.0|1|Retirada
OS002|iPhone 13|Bateria|1.5|2|Retirada
OS003|iPad Air|Placa|3.0|1|Retirada
OS003|iPad Air|Camara|2.5|2|Retirada
OS004|Laptop HP|Ventilador|3.5|1|Retirada
`;