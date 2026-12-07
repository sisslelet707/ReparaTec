#include <iostream>
#include <string>
#include <stdexcept>
#include <limits>
#include <cmath>
#include <type_traits>
#include "Pieza.h"
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;

// ==========================================
// FUNCIONES PARA REGISTRAR PIEZAS
// ==========================================

// La pila estatica tiene una capacidad de 20 piezas.
void registrarPieza(PilaEstatica& pila, Pieza pieza) {
    if (pila.estaLlena()) {
        throw overflow_error(
            "La bandeja magnetica esta llena. No se pueden agregar mas piezas."
        );
    }

    pila.push(pieza);
}

// La pila enlazada permite agregar piezas sin limite fijo.
void registrarPieza(PilaEnlazada& pila, Pieza pieza) {
    pila.push(pieza);
}

// ==========================================
// COMPARAR DOS PIEZAS
// ==========================================

bool sonIguales(Pieza pieza1, Pieza pieza2) {
    return pieza1.getTipo() == pieza2.getTipo() &&
           fabs(pieza1.getLargoTornillo() -
                pieza2.getLargoTornillo()) < 0.001 &&
           pieza1.getPosicion() == pieza2.getPosicion();
}

// ==========================================
// LEER LOS DATOS DE UNA PIEZA
// ==========================================

Pieza leerPieza() {
    string tipo;
    double largo;
    int posicion;

    cin.ignore(numeric_limits<streamsize>::max(), '\n');

    cout << "Tipo de pieza: ";
    getline(cin, tipo);

    cout << "Largo del tornillo (mm): ";
    cin >> largo;

    cout << "Posicion de la pieza: ";
    cin >> posicion;

    return Pieza(tipo, largo, posicion);
}

// ==========================================
// FUNCION PRINCIPAL DEL TECNICO
// ==========================================

template <typename TipoPila>
void moduloTecnico(TipoPila& pila, string equipo) {

    int opcion;

    do {
        cout << "\n==================================" << endl;
        cout << "       MODULO DEL TECNICO" << endl;
        cout << "Equipo seleccionado: " << equipo << endl;
        cout << "==================================" << endl;

        cout << "1. Registrar pieza retirada (Desarme)" << endl;
        cout << "2. Rearmar equipo" << endl;
        cout << "3. Mostrar piezas registradas" << endl;
        cout << "4. Deshacer ultimo registro" << endl;
        cout << "5. Regresar al menu principal" << endl;

        cout << "\nSeleccione una opcion: ";
        cin >> opcion;

        switch (opcion) {

            // ==================================
            // 1. DESARMAR EQUIPO
            // ==================================

            case 1: {
                cout << "\n--- REGISTRAR PIEZA RETIRADA ---" << endl;

                try {
                    Pieza nueva = leerPieza();

                    registrarPieza(pila, nueva);

                    cout << "\nPieza registrada correctamente." << endl;
                    cout << "Piezas en la pila: "
                         << pila.tamano() << endl;

                } catch (const overflow_error& e) {
                    cout << "\nALERTA: " << e.what() << endl;
                }

                break;
            }

            // ==================================
            // 2. REARMAR EQUIPO
            // ==================================

            case 2: {
                cout << "\n--- MODO REARMADO ---" << endl;

                if (pila.estaVacia()) {
                    cout << "No hay piezas pendientes de colocar."
                         << endl;
                    break;
                }

                auto esperada = pila.peek();

                cout << "\nLa siguiente pieza que debe colocar es:"
                     << endl;

                cout << "Tipo: " << esperada->getTipo() << endl;
                cout << "Largo del tornillo: "
                     << esperada->getLargoTornillo()
                     << " mm" << endl;
                cout << "Posicion: "
                     << esperada->getPosicion() << endl;

                cout << "\nIngrese los datos de la pieza que va a colocar:"
                     << endl;

                Pieza colocada = leerPieza();

                if (sonIguales(*esperada, colocada)) {

                    pila.pop();

                    cout << "\nPieza colocada correctamente."
                         << endl;

                    cout << "Piezas pendientes: "
                         << pila.tamano() << endl;

                } else {

                    cout << "\nALERTA: PIEZA FUERA DE ORDEN."
                         << endl;

                    cout << "La pieza no coincide con la que debe colocarse."
                         << endl;

                    cout << "No se retiro ninguna pieza de la pila."
                         << endl;
                }

                break;
            }

            // ==================================
            // 3. MOSTRAR PIEZAS
            // ==================================

            case 3: {
                cout << "\n--- PIEZAS REGISTRADAS ---" << endl;

                pila.mostrar();

                cout << "\nTotal de piezas: "
                     << pila.tamano() << endl;

                break;
            }

            // ==================================
            // 4. DESHACER ULTIMO REGISTRO
            // ==================================

            case 4: {
                cout << "\n--- DESHACER ULTIMO REGISTRO ---"
                     << endl;

                if (pila.estaVacia()) {
                    cout << "No existen registros para deshacer."
                         << endl;
                } else {
                    Pieza eliminada = pila.pop();

                    cout << "Se deshizo el registro de la pieza: "
                         << eliminada.getTipo() << endl;

                    cout << "Piezas restantes: "
                         << pila.tamano() << endl;
                }

                break;
            }

            // ==================================
            // 5. REGRESAR
            // ==================================

            case 5:
                cout << "\nRegresando al menu principal..."
                     << endl;
                break;

            default:
                cout << "\nOpcion no valida. Intente nuevamente."
                     << endl;
        }

    } while (opcion != 5);
}

// ==========================================
// MENU PRINCIPAL
// ==========================================

int main() {

    int opcion;

    cout << "==================================" << endl;
    cout << "       SISTEMA REPARETEC" << endl;
    cout << "       MODULO DEL TECNICO" << endl;
    cout << "==================================" << endl;

    do {
        cout << "\n========== SELECCION DE EQUIPO =========="
             << endl;

        cout << "1. Celular" << endl;
        cout << "2. Tablet" << endl;
        cout << "3. Laptop" << endl;
        cout << "4. Salir" << endl;

        cout << "\nSeleccione el tipo de equipo: ";
        cin >> opcion;

        switch (opcion) {

            // ==================================
            // CELULAR: PILA ESTATICA
            // ==================================

            case 1: {
                PilaEstatica pilaCelular;

                cout << "\nEquipo seleccionado: CELULAR"
                     << endl;

                cout << "Estructura utilizada: PILA ESTATICA"
                     << endl;

                cout << "Capacidad maxima: "
                     << pilaCelular.capacidad()
                     << " piezas." << endl;

                moduloTecnico(pilaCelular, "Celular");

                break;
            }

            // ==================================
            // TABLET: PILA ENLAZADA
            // ==================================

            case 2: {
                PilaEnlazada pilaTablet;

                cout << "\nEquipo seleccionado: TABLET"
                     << endl;

                cout << "Estructura utilizada: PILA ENLAZADA"
                     << endl;

                moduloTecnico(pilaTablet, "Tablet");

                break;
            }

            // ==================================
            // LAPTOP: PILA ENLAZADA
            // ==================================

            case 3: {
                PilaEnlazada pilaLaptop;

                cout << "\nEquipo seleccionado: LAPTOP"
                     << endl;

                cout << "Estructura utilizada: PILA ENLAZADA"
                     << endl;

                moduloTecnico(pilaLaptop, "Laptop");

                break;
            }

            // ==================================
            // SALIR
            // ==================================

            case 4:
                cout << "\nGracias por utilizar REPARETEC."
                     << endl;
                break;

            default:
                cout << "\nOpcion no valida. Intente nuevamente."
                     << endl;
        }

    } while (opcion != 4);

    return 0;
}