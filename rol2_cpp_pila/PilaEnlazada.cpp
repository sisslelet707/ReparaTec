#include "PilaEnlazada.h"
#include <iostream>
#include <stdexcept>

using namespace std;

// Inicializa la pila enlazada
PilaEnlazada::PilaEnlazada()
    : tope(nullptr), cantidad(0) {
}

// Libera todos los nodos de la pila
PilaEnlazada::~PilaEnlazada() {
    while (tope != nullptr) {
        Nodo* auxiliar = tope;
        tope = tope->getSiguiente();
        delete auxiliar;
    }

    cantidad = 0;
}

// Agrega una pieza a la pila
void PilaEnlazada::push(Pieza x) {
    Nodo* nuevo = new Nodo(x);

    nuevo->setSiguiente(tope);
    tope = nuevo;

    cantidad++;
}

// Retira y devuelve la pieza superior
Pieza PilaEnlazada::pop() {
    if (estaVacia()) {
        throw underflow_error(
            "No se puede retirar: la pila enlazada esta vacia."
        );
    }

    Nodo* auxiliar = tope;
    Pieza pieza = auxiliar->getDato();

    tope = tope->getSiguiente();

    delete auxiliar;
    cantidad--;

    return pieza;
}

// Consulta la pieza superior sin retirarla
optional<Pieza> PilaEnlazada::peek() const {
    if (estaVacia()) {
        return nullopt;
    }

    return tope->getDato();
}

// Verifica si la pila esta vacia
bool PilaEnlazada::estaVacia() const {
    return tope == nullptr;
}

// Devuelve la cantidad de elementos
int PilaEnlazada::tamano() const {
    return cantidad;
}

// Muestra los elementos de la pila
void PilaEnlazada::mostrar() const {
    if (estaVacia()) {
        cout << "La pila enlazada esta vacia." << endl;
        return;
    }

    cout << "\nPiezas en la pila enlazada "
         << "(de arriba hacia abajo):" << endl;

    Nodo* actual = tope;

    while (actual != nullptr) {
        Pieza pieza = actual->getDato();

        cout << "Pieza: " << pieza.getTipo()
             << " | Tornillo: "
             << pieza.getLargoTornillo()
             << " mm | Posicion: "
             << pieza.getPosicion()
             << endl;

        actual = actual->getSiguiente();
    }
}