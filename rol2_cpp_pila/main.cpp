#include <iostream>
#include "Pieza.h"
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;

int main() {

    cout << "==================================" << endl;
    cout << "       SISTEMA REPARETEC" << endl;
    cout << "       MODULO DEL TECNICO" << endl;
    cout << "==================================" << endl;

    // Creacion de las estructuras de datos
    PilaEstatica pilaEstatica;
    PilaEnlazada pilaEnlazada;

    cout << "\nEstructuras creadas correctamente." << endl;

    cout << "\nPila estatica:" << endl;
    cout << "Capacidad: " << pilaEstatica.capacidad() << endl;

    cout << "\nPila enlazada:" << endl;
    cout << "Estructura inicializada." << endl;

    return 0;
}