import { ListaEnlazada } from "../estructuras/ListaEnlazada";

// Convierte el texto de guias.txt en un Map: id_guia -> { modelo, lista }.
// Formato: un registro por linea, columnas separadas por |, la primera linea empieza con #.
// Columnas: id_guia|modelo|num_paso|descripcion|pieza|largo_tornillo_mm
export function parseGuias(texto) {
  const guias = new Map();
  texto.split(/\r?\n/).forEach((linea) => {
    const l = linea.trim();
    if (l === "" || l.startsWith("#")) return;
    const c = l.split("|").map((s) => s.trim());
    if (c.length < 6) return; // linea incompleta: se ignora
    const [id_guia, modelo, num, descripcion, pieza, largo] = c;
    if (!guias.has(id_guia)) {
      guias.set(id_guia, { modelo, lista: new ListaEnlazada() });
    }
    guias.get(id_guia).lista.agregarAlFinal({
      id_guia,
      modelo,
      num_paso: Number(num),
      descripcion,
      pieza,
      largo_tornillo_mm: Number(largo),
    });
  });
  return guias;
}

// Convierte las guias de nuevo al texto de guias.txt (mismo formato del contrato).
// Los pasos se numeran de nuevo 1..n segun su posicion en la lista.
export function serializarGuias(guias) {
  const lineas = ["# id_guia|modelo|num_paso|descripcion|pieza|largo_tornillo_mm"];
  guias.forEach((guia, id) => {
    guia.lista.mostrar().forEach((p, i) => {
      lineas.push([id, guia.modelo, i + 1, p.descripcion, p.pieza, p.largo_tornillo_mm].join("|"));
    });
  });
  return lineas.join("\n");
}