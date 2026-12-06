import { Nodo } from "./Nodo";

export class PilaEnlazada {
    #tope =null;
    #tam = 0;

    //Agrega x en el tope de la pila
    push(x) {
    const nuevo = new Nodo(x);
    nuevo.siguiente = this.#tope;
    this.#tope = nuevo;
    this.#tam++;
    }

    //Quita y devuelve el tope. Lanza error si la pila esta vacia 
    pop(){
        if (this.#tope === null) throw new Error("Pila vacía");
    const valor = this.#tope.valor;
    this.#tope = this.#tope.siguiente;
    this.#tam--;
    return valor;
    }

    //Devuelve el tope sin quitarlo. Devuelve null si esta vacia 
    peek(){
        return this.#tope === null ? null : this.#tope.valor;
    }

    //Devuelve true si la pila no tiene elementos
    estaVacia(){
        return this.#tope === null;
    }

    //Devuelve la cantiad de elementos
    tamano(){
         return this.#tam;

    }

    //Devuelve un texto con los elementos del tope hacia abajo 
    mostrar (){
         const partes = [];
    let actual = this.#tope;
    while (actual !== null) {
      partes.push(String(actual.valor));
      actual = actual.siguiente;
    }
    return partes.length ? partes.join(" → ") : "(vacía)";
    }
}