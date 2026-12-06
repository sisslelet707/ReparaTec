#include "PilaEnlazada.h"
#include <iostream>
#include <stdexcept>

using namespace std;

// Inicializa la pila enlazada
PilaEnlazada::PilaEnlazada()
    : tope(nullptr), cantidad(0) {
}

// Libera los nodos de la pila
PilaEnlazada::~PilaEnlazada() {
    // TODO: Implementar liberacion de nodos en el Avance 2
}

// Agrega una pieza a la pila
void PilaEnlazada::push(Pieza x) {
    // TODO: Implementar en el Avance 2
}

// Retira y devuelve la pieza superior
Pieza PilaEnlazada::pop() {
    // TODO: Implementar en el Avance 2
    return Pieza();
}

// Consulta la pieza superior sin retirarla
optional<Pieza> PilaEnlazada::peek() const {
    // TODO: Implementar en el Avance 2
    return nullopt;
}

// Verifica si la pila esta vacia
bool PilaEnlazada::estaVacia() const {
    // TODO: Implementar en el Avance 2
    return true;
}

// Devuelve la cantidad de elementos
int PilaEnlazada::tamano() const {
    // TODO: Implementar en el Avance 2
    return 0;
}

// Muestra los elementos de la pila
void PilaEnlazada::mostrar() const {
    // TODO: Implementar en el Avance 2
}