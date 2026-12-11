import { Nodo } from "./Nodo";

// Lista enlazada con cabeza y cola. Cada lista es una guia de reparacion:
// cada nodo guarda un paso (texto u objeto { id_guia, num_paso, ... }).
export class ListaEnlazada {
  #cabeza = null;
  #cola = null;
  #cantidad = 0;

  // Compara dos valores. Si son pasos (objetos) compara id_guia y num_paso.
  #igual(a, b) {
    if (a !== null && b !== null && typeof a === "object" && typeof b === "object") {
      return a.id_guia === b.id_guia && a.num_paso === b.num_paso;
    }
    return a === b;
  }

  // x puede ser un valor o una funcion condicion (valor => true/false).
  #coincide(valor, x) {
    return typeof x === "function" ? x(valor) : this.#igual(valor, x);
  }

  // Devuelve el nodo que contiene x, o null si no existe.
  #buscarNodo(x) {
    let actual = this.#cabeza;
    while (actual !== null && !this.#coincide(actual.valor, x)) {
      actual = actual.siguiente;
    }
    return actual;
  }

  // Recursion: cuenta los nodos desde "nodo" hasta el final que cumplen la condicion.
  #contar(nodo, condicion) {
    if (nodo === null) return 0;
    return (condicion(nodo.valor) ? 1 : 0) + this.#contar(nodo.siguiente, condicion);
  }

  // Recursion: primero baja hasta el final y al regresar agrega cada valor,
  // asi quedan en orden inverso. Un solo recorrido: O(n).
  #reves(nodo, salida) {
    if (nodo === null) return salida;
    this.#reves(nodo.siguiente, salida);
    salida.push(nodo.valor);
    return salida;
  }

  // Agrega x al inicio. Si la lista estaba vacia, la cola tambien apunta al nuevo nodo.
  agregarAlInicio(x) {
    const nuevo = new Nodo(x);
    nuevo.siguiente = this.#cabeza;
    this.#cabeza = nuevo;
    if (this.#cola === null) this.#cola = nuevo;
    this.#cantidad++;
  }

  // Agrega x al final usando la cola (sin recorrer la lista).
  agregarAlFinal(x) {
    const nuevo = new Nodo(x);
    if (this.#cola === null) {
      this.#cabeza = nuevo;
    } else {
      this.#cola.siguiente = nuevo;
    }
    this.#cola = nuevo;
    this.#cantidad++;
  }

  // Inserta x despues del nodo con valor ref. Devuelve false si ref no existe.
  insertarDespuesDe(ref, x) {
    const nodoRef = this.#buscarNodo(ref);
    if (nodoRef === null) return false;
    const nuevo = new Nodo(x);
    nuevo.siguiente = nodoRef.siguiente;
    nodoRef.siguiente = nuevo;
    if (nodoRef === this.#cola) this.#cola = nuevo;
    this.#cantidad++;
    return true;
  }

  // Devuelve el valor guardado que coincide con x (valor o condicion), o null si no existe.
  buscar(x) {
    const nodo = this.#buscarNodo(x);
    return nodo === null ? null : nodo.valor;
  }

  // Elimina el primer nodo con valor x. Devuelve false si no existe.
  // Actualiza cabeza y cola al eliminar el primero o el ultimo.
  eliminar(x) {
    let previo = null;
    let actual = this.#cabeza;
    while (actual !== null && !this.#coincide(actual.valor, x)) {
      previo = actual;
      actual = actual.siguiente;
    }
    if (actual === null) return false;
    if (previo === null) {
      this.#cabeza = actual.siguiente;
    } else {
      previo.siguiente = actual.siguiente;
    }
    if (actual === this.#cola) this.#cola = previo;
    this.#cantidad--;
    return true;
  }

  // Cantidad de nodos.
  tamano() {
    return this.#cantidad;
  }

  // True si no hay nodos.
  estaVacia() {
    return this.#cabeza === null;
  }

  // Arreglo con los valores de cabeza a cola (para dibujar los nodos).
  mostrar() {
    const valores = [];
    let actual = this.#cabeza;
    while (actual !== null) {
      valores.push(actual.valor);
      actual = actual.siguiente;
    }
    return valores;
  }

  // Cuenta los nodos con recursion. Sin argumentos cuenta todos; con una
  // condicion (valor => true/false) cuenta solo los que la cumplen.
  contarRecursivo(condicion = () => true) {
    return this.#contar(this.#cabeza, condicion);
  }

  // Valores en orden inverso con recursion (guia de armado).
  mostrarAlReves() {
    return this.#reves(this.#cabeza, []);
  }

  // Registra cada llamada de mostrarAlReves para dibujar la pila de llamadas.
  // Eventos: "entra" (se apila una llamada), "base" (llega al final: nodo null)
  // e "imprime" (la llamada termina y devuelve su valor).
  trazaMostrarAlReves() {
    const traza = [];
    const recorrer = (nodo, nivel) => {
      if (nodo === null) {
        traza.push({ accion: "base", nivel, valor: null });
        return;
      }
      traza.push({ accion: "entra", nivel, valor: nodo.valor });
      recorrer(nodo.siguiente, nivel + 1);
      traza.push({ accion: "imprime", nivel, valor: nodo.valor });
    };
    recorrer(this.#cabeza, 0);
    return traza;
  }
}