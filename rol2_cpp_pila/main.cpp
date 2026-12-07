#include <iostream>
#include <stdexcept>
#include "Pieza.h"
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;

int main() {

    cout << "==================================" << endl;
    cout << "       SISTEMA REPARETEC" << endl;
    cout << "       MODULO DEL TECNICO" << endl;
    cout << "==================================" << endl;

    // Creacion de las estructuras
    PilaEstatica pilaEstatica;
    PilaEnlazada pilaEnlazada;

    // Piezas de ejemplo
    Pieza pantalla("Pantalla", 2.5, 1);
    Pieza bateria("Bateria", 1.5, 2);
    Pieza camara("Camara", 2.0, 3);

    // ==================================
    // PRUEBAS DE PILA ESTATICA
    // ==================================

    cout << "\n========== PILA ESTATICA ==========" << endl;

    cout << "\n1. Comprobar pila vacia:" << endl;
    cout << (pilaEstatica.estaVacia() ? "Pila vacia" : "Tiene piezas") << endl;

    cout << "\n2. Agregar piezas:" << endl;
    pilaEstatica.push(pantalla);
    pilaEstatica.push(bateria);
    pilaEstatica.push(camara);

    cout << "Piezas agregadas: " << pilaEstatica.tamano() << endl;

    cout << "\n3. Mostrar piezas:" << endl;
    pilaEstatica.mostrar();

    cout << "\n4. Consultar pieza superior (peek):" << endl;

    if (pilaEstatica.peek().has_value()) {
        cout << "Pieza superior: "
             << pilaEstatica.peek()->getTipo() << endl;
    }

    cout << "\n5. Retirar pieza superior (pop):" << endl;
    Pieza retirada = pilaEstatica.pop();

    cout << "Pieza retirada: " << retirada.getTipo() << endl;
    cout << "Piezas restantes: " << pilaEstatica.tamano() << endl;

    cout << "\n6. Probar capacidad maxima:" << endl;

    try {
        for (int i = pilaEstatica.tamano();
             i < pilaEstatica.capacidad(); i++) {
            pilaEstatica.push(
                Pieza("Pieza de prueba", 1.0, i + 1)
            );
        }

        cout << "Pila llena: "
             << (pilaEstatica.estaLlena() ? "SI" : "NO") << endl;

        pilaEstatica.push(Pieza("Pieza adicional", 1.0, 21));

    } catch (const overflow_error& e) {
        cout << "Excepcion controlada: " << e.what() << endl;
    }

    cout << "\n7. Probar retiro de pila vacia:" << endl;

    while (!pilaEstatica.estaVacia()) {
        pilaEstatica.pop();
    }

    try {
        pilaEstatica.pop();
    } catch (const underflow_error& e) {
        cout << "Excepcion controlada: " << e.what() << endl;
    }

    cout << "\n8. Probar peek en pila vacia:" << endl;

    if (!pilaEstatica.peek().has_value()) {
        cout << "Correcto: peek devuelve un valor vacio." << endl;
    } else {
        cout << "Error: la pila deberia estar vacia." << endl;
    }

    // ==================================
    // PRUEBAS DE PILA ENLAZADA
    // ==================================

    cout << "\n========== PILA ENLAZADA ==========" << endl;

    cout << "\n1. Comprobar pila vacia:" << endl;
    cout << (pilaEnlazada.estaVacia() ? "Pila vacia" : "Tiene piezas") << endl;

    cout << "\n2. Agregar piezas:" << endl;
    pilaEnlazada.push(pantalla);
    pilaEnlazada.push(bateria);
    pilaEnlazada.push(camara);

    cout << "Piezas agregadas: " << pilaEnlazada.tamano() << endl;

    cout << "\n3. Mostrar piezas:" << endl;
    pilaEnlazada.mostrar();

    cout << "\n4. Consultar pieza superior (peek):" << endl;

    if (pilaEnlazada.peek().has_value()) {
        cout << "Pieza superior: "
             << pilaEnlazada.peek()->getTipo() << endl;
    }

    cout << "\n5. Retirar pieza superior (pop):" << endl;
    retirada = pilaEnlazada.pop();

    cout << "Pieza retirada: " << retirada.getTipo() << endl;
    cout << "Piezas restantes: " << pilaEnlazada.tamano() << endl;

    cout << "\n6. Probar retiro de pila vacia:" << endl;

    while (!pilaEnlazada.estaVacia()) {
        pilaEnlazada.pop();
    }

    try {
        pilaEnlazada.pop();
    } catch (const underflow_error& e) {
        cout << "Excepcion controlada: " << e.what() << endl;
    }

    // Prueba de peek en pila vacia
    cout << "\n7. Probar peek en pila vacia:" << endl;

    if (!pilaEnlazada.peek().has_value()) {
        cout << "Correcto: peek devuelve un valor vacio." << endl;
    } else {
        cout << "Error: la pila deberia estar vacia." << endl;
    }

    // Prueba con un solo elemento
    cout << "\n8. Probar pila con un solo elemento:" << endl;

    pilaEnlazada.push(Pieza("Pantalla", 2.5, 1));

    cout << "Cantidad: " << pilaEnlazada.tamano() << endl;
    cout << "Pieza superior: "
         << pilaEnlazada.peek()->getTipo() << endl;

    Pieza unica = pilaEnlazada.pop();

    cout << "Pieza retirada: " << unica.getTipo() << endl;
    cout << "Pila vacia: "
         << (pilaEnlazada.estaVacia() ? "SI" : "NO") << endl;

    // Prueba con mas de 20 elementos
    cout << "\n9. Probar mas de 20 piezas:" << endl;

    for (int i = 1; i <= 25; i++) {
        pilaEnlazada.push(
            Pieza("Pieza de prueba", 1.0, i)
        );
    }

    cout << "Piezas agregadas: "
         << pilaEnlazada.tamano() << endl;

    cout << "Se pudieron agregar mas de 20 piezas correctamente."
         << endl;

    while (!pilaEnlazada.estaVacia()) {
        pilaEnlazada.pop();
    }

    cout << "Piezas restantes despues de retirar todas: "
         << pilaEnlazada.tamano() << endl;

    // Prueba del destructor
    cout << "\n10. Probar liberacion de memoria:" << endl;

    {
        PilaEnlazada pilaTemporal;

        for (int i = 1; i <= 25; i++) {
            pilaTemporal.push(
                Pieza("Pieza temporal", 1.0, i)
            );
        }

        cout << "Pila temporal creada con "
             << pilaTemporal.tamano() << " nodos." << endl;

    } // Aqui se ejecuta automaticamente el destructor

    cout << "Pila temporal fuera de alcance." << endl;
    cout << "Destructor ejecutado." << endl;

    // Mensaje final
    cout << "\n==================================" << endl;
    cout << "       PRUEBAS FINALIZADAS" << endl;
    cout << "==================================" << endl;

    return 0;
    }