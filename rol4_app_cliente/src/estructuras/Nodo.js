export class Nodo {
    #valor;
    #siguiente;

    //Guarda un vallor y empieza sin siguiente 
    constructor (valor){
        this.#valor = valor;
        this.#siguiente = null;
    }

    // Devuelve el valor guardado en el nodo
    get valor() { 
        return this.#valor; 
    }

    //Devuelve el nodo siguiente (o null)
    get siguiente() { 
        return this.#siguiente; 
    }

    //Cambia el nodo siguiente 
    set siguiente(nodo) { 
        this.#siguiente = nodo;
    }

}
