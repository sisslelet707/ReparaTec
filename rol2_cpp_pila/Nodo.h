#ifndef NODO_H
#define NODO_H

#include "Pieza.h"

class Nodo {
private:
    Pieza dato;
    Nodo* siguiente;

public:
    // Constructor del nodo
    Nodo(Pieza dato)
        : dato(dato), siguiente(nullptr) {}

    // Obtiene la pieza almacenada
    Pieza getDato() const {
        return dato;
    }

    // Obtiene el siguiente nodo
    Nodo* getSiguiente() const {
        return siguiente;
    }

    // Modifica la pieza almacenada
    void setDato(Pieza dato) {
        this->dato = dato;
    }

    // Modifica el siguiente nodo
    void setSiguiente(Nodo* siguiente) {
        this->siguiente = siguiente;
    }
};

#endif