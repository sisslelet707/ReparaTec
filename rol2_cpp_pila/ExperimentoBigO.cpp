#include <iostream>
#include <chrono>
#include <streambuf>
#include <iomanip>
#include "Pieza.h"
#include "PilaEnlazada.h"

using namespace std;
using namespace chrono;

// Clase para descartar la salida de mostrar() durante la medicion
class NullBuffer : public streambuf {
protected:
    int overflow(int caracter) override {
        return traits_type::not_eof(caracter);
    }
};

void ejecutarExperimento(int n) {

    PilaEnlazada pila;

    // Medir push()
    auto inicioPush = high_resolution_clock::now();

    for (int i = 1; i <= n; i++) {
        pila.push(Pieza("Pieza", 1.0, i));
    }

    auto finPush = high_resolution_clock::now();

    auto tiempoPush =
        duration_cast<microseconds>(finPush - inicioPush).count();

    // Medir mostrar() sin imprimir miles de lineas en consola
    NullBuffer bufferNulo;
    streambuf* bufferOriginal = cout.rdbuf(&bufferNulo);

    auto inicioMostrar = high_resolution_clock::now();

    pila.mostrar();

    auto finMostrar = high_resolution_clock::now();

    cout.rdbuf(bufferOriginal);

    auto tiempoMostrar =
        duration_cast<microseconds>(finMostrar - inicioMostrar).count();

    cout << left << setw(15) << n
         << setw(20) << tiempoPush
         << setw(20) << tiempoMostrar << endl;
}

int main() {

    cout << "============================================" << endl;
    cout << "       EXPERIMENTO DE COMPLEJIDAD BIG O" << endl;
    cout << "       REPARETEC - ROL 2" << endl;
    cout << "============================================" << endl;

    cout << "\n";
    cout << left << setw(15) << "Elementos (n)"
         << setw(20) << "Push (microseg)"
         << setw(20) << "Mostrar (microseg)" << endl;

    cout << "-------------------------------------------------------" << endl;

    ejecutarExperimento(1000);
    ejecutarExperimento(5000);
    ejecutarExperimento(10000);

    cout << "\nExperimento finalizado." << endl;

    return 0;
}