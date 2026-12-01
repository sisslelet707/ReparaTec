#pragma once
#include <string>

// Cola con arreglo y dos contadores (frente y fin).
class Cola {
private:
    std::string* datos;
    int capacidad;
    int frente;
    int fin;
    int cantidad;

public:
    // Crea la cola con una capacidad fija.
    Cola(int capacidad = 10) : datos(nullptr), capacidad(capacidad), frente(0), fin(0), cantidad(0) {}

    // Libera el arreglo. (pendiente)
    ~Cola() {}

    // Agrega x al final. Si la cola está llena, lanza error.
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