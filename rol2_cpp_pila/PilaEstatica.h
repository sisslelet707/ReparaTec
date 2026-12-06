#ifndef PILA_ESTATICA_H
#define PILA_ESTATICA_H

#include "Pieza.h"
#include <optional>

class PilaEstatica {
private:
    static const int MAX = 20;

    Pieza elementos[MAX];
    int tope;
    int cantidad;

public:
    // Constructor de la pila estatica
    PilaEstatica();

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

    // Verifica si la pila esta llena
    bool estaLlena() const;

    // Devuelve la capacidad maxima
    int capacidad() const;
};

#endif
