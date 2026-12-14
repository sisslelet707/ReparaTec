import { ListaEnlazada } from "../estructuras/ListaEnlazada";

function crear(...valores) {
  const lista = new ListaEnlazada();
  valores.forEach((v) => lista.agregarAlFinal(v));
  return lista;
}

// Corre todas las pruebas y devuelve [{ grupo, descripcion, esperado, obtenido, ok }]
export function correrPruebas() {
  const resultados = [];
  const probar = (grupo, descripcion, esperado, obtenido) => {
    resultados.push({
      grupo,
      descripcion,
      esperado,
      obtenido,
      ok: JSON.stringify(esperado) === JSON.stringify(obtenido),
    });
  };

  // 1. Lista vacia
  let g = "Lista vacia";
  const vacia = new ListaEnlazada();
  probar(g, "estaVacia()", true, vacia.estaVacia());
  probar(g, "tamano()", 0, vacia.tamano());
  probar(g, "mostrar()", [], vacia.mostrar());
  probar(g, "contarRecursivo()", 0, vacia.contarRecursivo());
  probar(g, "mostrarAlReves()", [], vacia.mostrarAlReves());
  probar(g, "eliminar('A')", false, vacia.eliminar("A"));
  probar(g, "buscar('A')", null, vacia.buscar("A"));
  probar(g, "insertarDespuesDe('A','B')", false, vacia.insertarDespuesDe("A", "B"));

  // 2. Un solo elemento
  g = "Un solo elemento";
  const uno = crear("A");
  probar(g, "tamano()", 1, uno.tamano());
  probar(g, "mostrar()", ["A"], uno.mostrar());
  probar(g, "contarRecursivo()", 1, uno.contarRecursivo());
  probar(g, "mostrarAlReves()", ["A"], uno.mostrarAlReves());
  probar(g, "eliminar('A')", true, uno.eliminar("A"));
  probar(g, "estaVacia() tras eliminar", true, uno.estaVacia());
  uno.agregarAlFinal("B");
  probar(g, "agregarAlFinal('B') tras vaciar", ["B"], uno.mostrar());

  // 3. Valor que no existe
  g = "Valor que no existe";
  const dos = crear("A", "B");
  probar(g, "insertarDespuesDe('Z','X')", false, dos.insertarDespuesDe("Z", "X"));
  probar(g, "eliminar('Z')", false, dos.eliminar("Z"));
  probar(g, "buscar('Z')", null, dos.buscar("Z"));
  probar(g, "la lista no cambia", ["A", "B"], dos.mostrar());

  // 4. Varios elementos: cabeza y cola correctas
  g = "Varios elementos (cabeza y cola)";
  const varios = crear("A", "B", "C");
  probar(g, "eliminar el primero 'A'", true, varios.eliminar("A"));
  probar(g, "mostrar()", ["B", "C"], varios.mostrar());
  varios.agregarAlFinal("D");
  probar(g, "agregarAlFinal('D')", ["B", "C", "D"], varios.mostrar());
  probar(g, "eliminar el ultimo 'D'", true, varios.eliminar("D"));
  varios.agregarAlFinal("E");
  probar(g, "agregarAlFinal('E') tras eliminar el ultimo", ["B", "C", "E"], varios.mostrar());
  probar(g, "insertarDespuesDe('E','F') (en la cola)", true, varios.insertarDespuesDe("E", "F"));
  varios.agregarAlFinal("G");
  probar(g, "agregarAlFinal('G') tras insertar en la cola", ["B", "C", "E", "F", "G"], varios.mostrar());
  varios.agregarAlInicio("Z");
  probar(g, "agregarAlInicio('Z')", ["Z", "B", "C", "E", "F", "G"], varios.mostrar());
  probar(g, "contarRecursivo()", 6, varios.contarRecursivo());
  probar(g, "mostrarAlReves()", ["G", "F", "E", "C", "B", "Z"], varios.mostrarAlReves());

  // 5. "Llena": la lista enlazada no tiene limite de capacidad
  g = "Muchos elementos (no se llena)";
  const muchos = new ListaEnlazada();
  for (let i = 1; i <= 500; i++) muchos.agregarAlFinal(i);
  probar(g, "tamano() con 500 elementos", 500, muchos.tamano());
  probar(g, "contarRecursivo() con 500 elementos", 500, muchos.contarRecursivo());

  // 6. Condiciones (buscar por pieza y contar tornillos)
  g = "Busqueda y conteo con condicion";
  const nums = crear(1, 2, 3, 4);
  probar(g, "buscar(x => x > 2)", 3, nums.buscar((x) => x > 2));
  probar(g, "buscar(x => x > 9) no existe", null, nums.buscar((x) => x > 9));
  probar(g, "contarRecursivo(x => x % 2 === 0)", 2, nums.contarRecursivo((x) => x % 2 === 0));
  probar(g, "eliminar(x => x === 4)", true, nums.eliminar((x) => x === 4));
  probar(g, "mostrar() tras eliminar", [1, 2, 3], nums.mostrar());

  return resultados;
}