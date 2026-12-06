// Nodo de la lista enlazada. Guarda un valor y la referencia al siguiente nodo.
// Todos los atributos son privados (#) segun las reglas del proyecto.
export class Nodo {
  #valor;
  #siguiente;

  constructor(valor) {
    this.#valor = valor;
    this.#siguiente = null;
  }

  get valor() {
    return this.#valor;
  }

  set valor(nuevoValor) {
    this.#valor = nuevoValor;
  }

  get siguiente() {
    return this.#siguiente;
  }

  set siguiente(nuevoNodo) {
    this.#siguiente = nuevoNodo;
  }
}