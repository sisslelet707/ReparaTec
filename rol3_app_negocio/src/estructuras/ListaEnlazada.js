import { Nodo } from "./Nodo";

// Lista enlazada con cabeza y cola. Cada lista representa una guia de
// reparacion: cada nodo es un paso de desarme.
// ESQUELETO (Avance 1): los metodos estan vacios, se implementan en el Avance 2.
export class ListaEnlazada {
  #cabeza;
  #cola;
  #cantidad;

  constructor() {
    this.#cabeza = null;
    this.#cola = null;
    this.#cantidad = 0;
  }

  // Agrega un nodo con el valor x al inicio de la lista.
  agregarAlInicio(x) {}

  // Agrega un nodo con el valor x al final de la lista.
  agregarAlFinal(x) {}

  // Inserta x despues del nodo que contiene ref. Devuelve false si ref no existe.
  insertarDespuesDe(ref, x) {
    return false;
  }

  // Busca x en la lista. Devuelve el nodo/valor encontrado o null si no existe.
  buscar(x) {
    return null;
  }

  // Elimina el primer nodo con valor x. Devuelve false si no existe.
  // Debe dejar cabeza y cola correctas al eliminar el primero o el ultimo.
  eliminar(x) {
    return false;
  }

  // Devuelve la cantidad de nodos de la lista.
  tamano() {
    return 0;
  }

  // Devuelve true si la lista no tiene nodos.
  estaVacia() {
    return true;
  }

  // Devuelve los valores de la lista en orden (de cabeza a cola) para dibujarlos.
  mostrar() {
    return [];
  }

  // Cuenta los nodos (o tornillos) de la lista usando recursion.
  contarRecursivo() {
    return 0;
  }

  // Devuelve los valores en orden inverso usando recursion (guia de armado).
  mostrarAlReves() {
    return [];
  }
}