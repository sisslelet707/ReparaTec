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
    // TODO: Implementar en el Avance 2
}

// Retira y devuelve la pieza superior
Pieza PilaEstatica::pop() {
    // TODO: Implementar en el Avance 2
    return Pieza();
}

// Consulta la pieza superior sin retirarla
optional<Pieza> PilaEstatica::peek() const {
    // TODO: Implementar en el Avance 2
    return nullopt;
}

// Verifica si la pila esta vacia
bool PilaEstatica::estaVacia() const {
    // TODO: Implementar en el Avance 2
    return true;
}

// Devuelve la cantidad de elementos
int PilaEstatica::tamano() const {
    // TODO: Implementar en el Avance 2
    return 0;
}

// Muestra los elementos de la pila
void PilaEstatica::mostrar() const {
    // TODO: Implementar en el Avance 2
}

// Verifica si la pila esta llena
bool PilaEstatica::estaLlena() const {
    // TODO: Implementar en el Avance 2
    return false;
}

// Devuelve la capacidad maxima
int PilaEstatica::capacidad() const {
    // TODO: Implementar en el Avance 2
    return MAX;
}