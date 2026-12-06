import { Nodo } from "./Nodo";

export class ColaEnlazada {
  #frente = null;
  #final = null;
  #tam = 0;

  // Agrega x al final de la cola
  enqueue(x) {}

  // Quita y devuelve el frente. Lanza error si la cola está vacía
  dequeue() {}

  // Devuelve el frente sin quitarlo. Devuelve null si está vacía
  front() {}

  // Devuelve true si la cola no tiene elementos
  estaVacia() {}

  // Devuelve la cantidad de elementos
  tamano() {}

  // Devuelve un texto con los elementos del frente al final
  mostrar() {}
}