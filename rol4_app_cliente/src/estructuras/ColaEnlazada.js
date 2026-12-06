import { Nodo } from "./Nodo";

export class ColaEnlazada {
  #frente = null;
  #final = null;
  #tam = 0;

  // Agrega x al final de la cola
  enqueue(x) {
    const nuevo = new Nodo(x);
    if (this.#final === null) {
      this.#frente = nuevo;
      this.#final = nuevo;
    } else {
      this.#final.siguiente = nuevo;
      this.#final = nuevo;
    }
    this.#tam++;
  }

  // Quita y devuelve el frente. Lanza error si la cola está vacía
  dequeue() {
    if (this.#frente === null) throw new Error("Cola vacía");
    const valor = this.#frente.valor;
    this.#frente = this.#frente.siguiente;
    if (this.#frente === null) this.#final = null; // la cola quedó vacía
    this.#tam--;
    return valor;
  }

  // Devuelve el frente sin quitarlo. Devuelve null si está vacía
  front() {
    return this.#frente === null ? null : this.#frente.valor;
  }

  // Devuelve true si la cola no tiene elementos
  estaVacia() {
    return this.#frente === null;
  }

  // Devuelve la cantidad de elementos
  tamano() {return this.#tam;}

  // Devuelve un texto con los elementos del frente al final
  mostrar() {
    const partes = [];
    let actual = this.#frente;
    while (actual !== null) {
      partes.push(String(actual.valor));
      actual = actual.siguiente;
    }
    return partes.length ? partes.join(" ← ") : "(vacía)";
  }
}