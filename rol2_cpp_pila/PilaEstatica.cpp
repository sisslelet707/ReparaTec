
#include "PilaEstatica.h"

#include <iostream>
#include <stdexcept>

using namespace std;

// Inicializa la pila estatica
PilaEstatica::PilaEstatica()
    : tope(-1), cantidad(0) {
}

// Agrega una pieza a la pila
void PilaEstatica::push(Pieza x) {
    if (estaLlena()) {
        throw overflow_error("La pila estatica esta llena.");
    }

    tope++;
    elementos[tope] = x;
    cantidad++;
}

// Retira y devuelve la pieza superior
Pieza PilaEstatica::pop() {
    if (estaVacia()) {
        throw underflow_error("No se puede retirar: la pila esta vacia.");
    }

    Pieza pieza = elementos[tope];
    tope--;
    cantidad--;

    return pieza;
}

// Consulta la pieza superior sin retirarla
optional<Pieza> PilaEstatica::peek() const {
    if (estaVacia()) {
        return nullopt;
    }

    return elementos[tope];
}

// Verifica si la pila esta vacia
bool PilaEstatica::estaVacia() const {
    return cantidad == 0;
}

// Devuelve la cantidad de elementos
int PilaEstatica::tamano() const {
    return cantidad;
}

// Muestra los elementos de la pila
void PilaEstatica::mostrar() const {
    if (estaVacia()) {
        cout << "La pila esta vacia." << endl;
        return;
    }

    cout << "\nPiezas en la pila (de arriba hacia abajo):" << endl;

    for (int i = tope; i >= 0; i--) {
        cout << "Pieza: " << elementos[i].getTipo()
             << " | Tornillo: " << elementos[i].getLargoTornillo()
             << " mm | Posicion: " << elementos[i].getPosicion()
             << endl;
    }
}

// Verifica si la pila esta llena
bool PilaEstatica::estaLlena() const {
    return cantidad == MAX;
}

// Devuelve la capacidad maxima
int PilaEstatica::capacidad() const {
    return MAX;
}
