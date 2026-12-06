#pragma once
#include <string>
#include <iostream>
#include <stdexcept>

// Cola con nodos y punteros (sin limite de tamano).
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

    // Libera todos los nodos, uno por uno.
    ~ColaEnlazada() {
        while (frente != nullptr) {
            Nodo* aux = frente;
            frente = frente->siguiente;
            delete aux;
        }
    }

    ColaEnlazada(const ColaEnlazada&) = delete;
    ColaEnlazada& operator=(const ColaEnlazada&) = delete;

    // Agrega x al final.
    void enqueue(const std::string& x) {
        Nodo* nuevo = new Nodo(x);
        if (fin == nullptr) {       // cola vacia: el nuevo es frente y fin
            frente = nuevo;
            fin = nuevo;
        } else {
            fin->siguiente = nuevo;
            fin = nuevo;
        }
        cantidad++;
    }

    // Saca y devuelve el del frente. Si esta vacia, lanza error.
    std::string dequeue() {
        if (estaVacia()) throw std::runtime_error("Cola vacia");
        Nodo* aux = frente;
        std::string x = aux->dato;
        frente = frente->siguiente;
        if (frente == nullptr) fin = nullptr;   // quedo vacia
        delete aux;
        cantidad--;
        return x;
    }

    // Devuelve el del frente sin sacarlo. Si esta vacia, devuelve valor vacio.
    std::string front() const {
        if (estaVacia()) return "";
        return frente->dato;
    }

    // true si no hay elementos.
    bool estaVacia() const { return frente == nullptr; }

    // Cantidad de elementos.
    int tamano() const { return cantidad; }

    // Imprime la cola de frente a fin.
    void mostrar() const {
        if (estaVacia()) { std::cout << "  (cola vacia)" << std::endl; return; }
        Nodo* actual = frente;
        int pos = 1;
        while (actual != nullptr) {
            std::cout << "  " << pos++ << ". " << actual->dato << std::endl;
            actual = actual->siguiente;
        }
    }
};