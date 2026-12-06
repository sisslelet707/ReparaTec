#pragma once
#include <string>
#include <iostream>
#include <stdexcept>

// Cola con arreglo y dos contadores (frente y fin). Es circular:
// cuando fin llega al final del arreglo, vuelve a la posicion 0.
class Cola {
private:
    std::string* datos;
    int capacidad;
    int frente;   // posicion del primero en salir
    int fin;      // posicion donde entra el proximo
    int cantidad;

public:
    // Crea el arreglo con una capacidad fija.
    Cola(int capacidad = 10)
        : datos(new std::string[capacidad]), capacidad(capacidad), frente(0), fin(0), cantidad(0) {}

    // Libera el arreglo de memoria.
    ~Cola() { delete[] datos; }

    // Evita copias, que provocarian liberar el mismo arreglo dos veces.
    Cola(const Cola&) = delete;
    Cola& operator=(const Cola&) = delete;

    // Agrega x al final. Si la cola esta llena, lanza error.
    void enqueue(const std::string& x) {
        if (cantidad == capacidad) throw std::runtime_error("Cola llena");
        datos[fin] = x;
        fin = (fin + 1) % capacidad;
        cantidad++;
    }

    // Saca y devuelve el del frente. Si esta vacia, lanza error.
    std::string dequeue() {
        if (estaVacia()) throw std::runtime_error("Cola vacia");
        std::string x = datos[frente];
        frente = (frente + 1) % capacidad;
        cantidad--;
        return x;
    }

    // Devuelve el del frente sin sacarlo. Si esta vacia, devuelve valor vacio.
    std::string front() const {
        if (estaVacia()) return "";
        return datos[frente];
    }

    // true si no hay elementos.
    bool estaVacia() const { return cantidad == 0; }

    // Cantidad de elementos.
    int tamano() const { return cantidad; }

    // Imprime la cola de frente a fin.
    void mostrar() const {
        if (estaVacia()) { std::cout << "  (cola vacia)" << std::endl; return; }
        for (int i = 0; i < cantidad; i++) {
            std::cout << "  " << (i + 1) << ". " << datos[(frente + i) % capacidad] << std::endl;
        }
    }
};