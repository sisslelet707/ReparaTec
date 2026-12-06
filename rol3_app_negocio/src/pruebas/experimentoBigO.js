import { ListaEnlazada } from "../estructuras/ListaEnlazada";

// Tres tamanos de n. Se mantienen moderados porque contarRecursivo y
// mostrarAlReves usan recursion (una llamada apilada por nodo).
export const TAMANOS = [1000, 2000, 4000];

const ahora = () =>
  typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();

function crear(n) {
  const lista = new ListaEnlazada();
  for (let i = 0; i < n; i++) lista.agregarAlFinal(i);
  return lista;
}

// Tiempo promedio por operacion, en microsegundos.
// Se repite en 5 tandas y se toma la mas rapida, para reducir el ruido
// (arranque en frio, recolector de basura, otras tareas del telefono).
function medir(accion, repeticiones) {
  for (let i = 0; i < 20; i++) accion(); // calentamiento
  let mejor = Infinity;
  for (let tanda = 0; tanda < 5; tanda++) {
    const inicio = ahora();
    for (let i = 0; i < repeticiones; i++) accion();
    const promedio = ((ahora() - inicio) * 1000) / repeticiones;
    if (promedio < mejor) mejor = promedio;
  }
  return mejor;
}

const OPERACIONES = [
  { nombre: "agregarAlInicio", esperado: "O(1)", reps: 2000, correr: (l) => l.agregarAlInicio(0) },
  { nombre: "agregarAlFinal", esperado: "O(1)", reps: 2000, correr: (l) => l.agregarAlFinal(0) },
  { nombre: "buscar (no existe)", esperado: "O(n)", reps: 50, correr: (l) => l.buscar(-1) },
  { nombre: "contarRecursivo", esperado: "O(n)", reps: 50, correr: (l) => l.contarRecursivo() },
  { nombre: "mostrarAlReves", esperado: "O(n)", reps: 30, correr: (l) => l.mostrarAlReves() },
];

// Devuelve { tamanos, filas: [{ nombre, esperado, tiempos, razon }] }
// razon = tiempo con el n mas grande / tiempo con el n mas pequeno.
// Con n x4: si es O(1) la razon ronda 1; si es O(n) ronda 4.
export function ejecutarExperimento() {
  const filas = OPERACIONES.map((op) => {
    const tiempos = TAMANOS.map((n) => {
      const lista = crear(n);
      return medir(() => op.correr(lista), op.reps);
    });
    return {
      nombre: op.nombre,
      esperado: op.esperado,
      tiempos,
      razon: tiempos[tiempos.length - 1] / tiempos[0],
    };
  });
  return { tamanos: TAMANOS, filas };
}