import { PilaEnlazada } from "./estructuras/PilaEnlazada";
import { ColaEnlazada } from "./estructuras/ColaEnlazada";

function intentar(fn) {
  try {
    return String(fn());
  } catch (e) {
    return "Error: " + e.message;
  }
}

export function correrPruebas() {
  const filas = [];
  const probar = (nombre, esperado, obtenido) =>
    filas.push({ nombre, esperado, obtenido, ok: esperado === obtenido });

  // ---- PILA ----
  const p = new PilaEnlazada();
  probar("Pila vacía: estaVacia", "true", String(p.estaVacia()));
  probar("Pila vacía: tamano", "0", String(p.tamano()));
  probar("Pila vacía: pop", "Error: Pila vacía", intentar(() => p.pop()));
  probar("Pila vacía: peek", "null", String(p.peek()));
  probar("Pila vacía: mostrar", "(vacía)", p.mostrar());
  p.push("A");
  probar("Pila 1 elemento: peek", "A", String(p.peek()));
  probar("Pila 1 elemento: tamano", "1", String(p.tamano()));
  p.push("B");
  p.push("C");
  probar("Pila 3 elementos: mostrar", "C → B → A", p.mostrar());
  probar("Pila pop devuelve el último", "C", String(p.pop()));
  p.pop();
  p.pop();
  probar("Pila tras vaciarse: estaVacia", "true", String(p.estaVacia()));
  probar("Pila tras vaciarse: pop", "Error: Pila vacía", intentar(() => p.pop()));

  // ---- COLA ----
  const c = new ColaEnlazada();
  probar("Cola vacía: estaVacia", "true", String(c.estaVacia()));
  probar("Cola vacía: dequeue", "Error: Cola vacía", intentar(() => c.dequeue()));
  probar("Cola vacía: front", "null", String(c.front()));
  probar("Cola vacía: mostrar", "(vacía)", c.mostrar());
  c.enqueue("X");
  probar("Cola 1 elemento: front", "X", String(c.front()));
  probar("Cola 1 elemento: tamano", "1", String(c.tamano()));
  c.enqueue("Y");
  c.enqueue("Z");
  probar("Cola 3 elementos: mostrar", "X ← Y ← Z", c.mostrar());
  probar("Cola dequeue sale el primero", "X", String(c.dequeue()));
  c.dequeue();
  c.dequeue();
  probar("Cola tras vaciarse: estaVacia", "true", String(c.estaVacia()));
  c.enqueue("W");
  probar("Cola reutilizada tras vaciarse: front", "W", String(c.front()));
  probar("Cola reutilizada: tamano", "1", String(c.tamano()));

  return filas;
}

// Experimento Big O con tres tamaños de n
export function correrExperimento() {
  const tamanos = [1000, 10000, 100000];
  const filas = [];
  for (const n of tamanos) {
    let t0 = performance.now();
    const c = new ColaEnlazada();
    for (let i = 0; i < n; i++) c.enqueue(i);
    for (let i = 0; i < n; i++) c.dequeue();
    const tCola = performance.now() - t0;

    t0 = performance.now();
    const pl = new PilaEnlazada();
    for (let i = 0; i < n; i++) pl.push(i);
    for (let i = 0; i < n; i++) pl.pop();
    const tPila = performance.now() - t0;

    t0 = performance.now();
    const arr = [];
    for (let i = 0; i < n; i++) arr.push(i);
    for (let i = 0; i < n; i++) arr.shift(); // permitido SOLO aquí, para comparar
    const tShift = performance.now() - t0;

    filas.push({
      n,
      cola: tCola.toFixed(2),
      pila: tPila.toFixed(2),
      shift: tShift.toFixed(2),
    });
  }
  return filas;
}