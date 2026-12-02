#ifndef PILA_ENLAZADA_H
#define PILA_ENLAZADA_H

#include "Nodo.h"
#include <optional>

class PilaEnlazada {
private:
    Nodo* tope;
    int cantidad;

public:
    // Constructor de la pila enlazada
    PilaEnlazada();

    // Destructor que libera los nodos
    ~PilaEnlazada();

    // Agrega una pieza a la pila
    void push(Pieza x);

    // Retira y devuelve la pieza superior
    Pieza pop();

    // Consulta la pieza superior sin retirarla
    std::optional<Pieza> peek() const;

    // Verifica si la pila esta vacia
    bool estaVacia() const;

    // Devuelve la cantidad de elementos
    int tamano() const;

    // Muestra los elementos de la pila
    void mostrar() const;
};

#endif