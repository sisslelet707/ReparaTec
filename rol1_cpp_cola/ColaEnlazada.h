#pragma once
#include <string>

// Cola con nodos y punteros (sin límite de tamaño).
class ColaEnlazada {
private:
    struct Nodo {
        std::string dato;
        Nodo* siguiente;
        Nodo(const std::string& d) : dato(d), siguiente(nullptr) {}
    };

    Nodo* frente;
    Nodo* fin;
    int cantidad;

public:
    ColaEnlazada() : frente(nullptr), fin(nullptr), cantidad(0) {}

    // Libera todos los nodos. (pendiente)
    ~ColaEnlazada() {}

    // Agrega x al final.
    void enqueue(const std::string& x) {}

    // Saca y devuelve el del frente. Si está vacía, lanza error.
    std::string dequeue() { return ""; }

    // Devuelve el del frente sin sacarlo. Si está vacía, devuelve valor vacío.
    std::string front() const { return ""; }

    // true si no hay elementos.
    bool estaVacia() const { return true; }

    // Cantidad de elementos.
    int tamano() const { return 0; }

    // Imprime la cola de frente a fin.
    void mostrar() const {}
};