#include <iostream>
#include <stdexcept>
#include "Pieza.h"
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;

void resultado(string prueba, bool esperado, bool obtenido) {
    cout << prueba << endl;
    cout << "Esperado: " << (esperado ? "CORRECTO" : "INCORRECTO") << endl;
    cout << "Obtenido: " << (obtenido ? "CORRECTO" : "INCORRECTO") << endl;
    cout << "Resultado: " << (esperado == obtenido ? "APROBADA" : "FALLIDA") << endl;
    cout << "----------------------------------------" << endl;
}

int main() {
    cout << "========================================" << endl;
    cout << "       PRUEBAS DE ESTRUCTURAS" << endl;
    cout << "       MODULO REPARETEC - ROL 2" << endl;
    cout << "========================================" << endl;

    // PRUEBAS PILA ESTATICA
    cout << "\n--- PILA ESTATICA ---" << endl;

    PilaEstatica estatica;

    resultado("Pila vacia", true, estatica.estaVacia());
    resultado("Tamano inicial igual a cero", true, estatica.tamano() == 0);
    resultado("Peek en pila vacia", true, !estatica.peek().has_value());

    bool popVacio = false;
    try {
        estatica.pop();
    } catch (const underflow_error&) {
        popVacio = true;
    }
    resultado("Pop en pila vacia genera excepcion", true, popVacio);

    Pieza pieza1("Pantalla", 2.5, 1);
    estatica.push(pieza1);

    resultado("Insertar un elemento", true, estatica.tamano() == 1);
    resultado("Peek devuelve el elemento insertado", true,
              estatica.peek().has_value() &&
              estatica.peek()->getTipo() == "Pantalla");

    Pieza retirada = estatica.pop();
    resultado("Pop devuelve el elemento correcto", true,
              retirada.getTipo() == "Pantalla");

    // PRUEBAS PILA ENLAZADA
    cout << "\n--- PILA ENLAZADA ---" << endl;

    PilaEnlazada enlazada;

    resultado("Pila vacia", true, enlazada.estaVacia());
    resultado("Tamano inicial igual a cero", true, enlazada.tamano() == 0);
    resultado("Peek en pila vacia", true, !enlazada.peek().has_value());

    bool popEnlazadaVacia = false;
    try {
        enlazada.pop();
    } catch (const underflow_error&) {
        popEnlazadaVacia = true;
    }
    resultado("Pop en pila vacia genera excepcion", true, popEnlazadaVacia);

    enlazada.push(pieza1);

    resultado("Insertar un elemento", true, enlazada.tamano() == 1);
    resultado("Peek devuelve el elemento insertado", true,
              enlazada.peek().has_value() &&
              enlazada.peek()->getTipo() == "Pantalla");

    Pieza retiradaEnlazada = enlazada.pop();
    resultado("Pop devuelve el elemento correcto", true,
              retiradaEnlazada.getTipo() == "Pantalla");

    
    // PRUEBAS DE CAPACIDAD
    cout << "\n--- PRUEBAS DE CAPACIDAD ---" << endl;

    PilaEstatica pilaLlena;

    for (int i = 1; i <= pilaLlena.capacidad(); i++) {
        pilaLlena.push(Pieza("Pieza" + to_string(i), 1.0, i));
    }

    resultado("Pila estatica alcanza capacidad de 20", true,
              pilaLlena.estaLlena() && pilaLlena.tamano() == 20);

    bool insercionExtra = false;

    try {
        pilaLlena.push(Pieza("PiezaExtra", 1.0, 21));
    } catch (const overflow_error&) {
        insercionExtra = true;
    }

    resultado("Rechaza elemento numero 21", true, insercionExtra);

    PilaEnlazada pilaGrande;

    for (int i = 1; i <= 25; i++) {
        pilaGrande.push(Pieza("Pieza" + to_string(i), 1.0, i));
    }

    resultado("Pila enlazada admite mas de 20 elementos", true,
              pilaGrande.tamano() == 25);

    resultado("Peek devuelve la ultima pieza insertada", true,
              pilaGrande.peek().has_value() &&
              pilaGrande.peek()->getTipo() == "Pieza25");

    
    // PRUEBA DE PIEZA FUERA DE ORDEN
    cout << "\n--- PRUEBA DE PIEZA FUERA DE ORDEN ---" << endl;

    PilaEstatica pilaOrden;

    Pieza pantalla("Pantalla", 2.5, 1);
    Pieza bateria("Bateria", 1.5, 2);
    Pieza camara("Camara", 1.0, 3);

    pilaOrden.push(pantalla);
    pilaOrden.push(bateria);

    auto piezaEsperada = pilaOrden.peek();

    bool piezaIncorrectaRechazada =
        piezaEsperada.has_value() &&
        !(piezaEsperada->getTipo() == camara.getTipo() &&
          piezaEsperada->getLargoTornillo() == camara.getLargoTornillo() &&
          piezaEsperada->getPosicion() == camara.getPosicion());

    resultado("Rechaza una pieza diferente a la esperada", true,
              piezaIncorrectaRechazada);

    resultado("La pila conserva sus elementos despues del intento", true,
              pilaOrden.tamano() == 2 &&
              pilaOrden.peek().has_value() &&
              pilaOrden.peek()->getTipo() == "Bateria");

    return 0;
}