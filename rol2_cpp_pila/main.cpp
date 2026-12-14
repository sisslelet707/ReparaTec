#include <iostream>
#include <fstream>
#include <sstream>
#include <string>
#include <vector>
#include <stdexcept>
#include <limits>
#include <cmath>
#include <iomanip>
#include <algorithm>
#include <cctype>
#include "Pieza.h"
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;

// Los programas se ejecutan desde su propia carpeta de rol.
const string ARCHIVO_ORDENES_REAL = "../datos/ordenes_servicio.txt";
const string ARCHIVO_ORDENES_EJEMPLO = "../datos/ejemplo/ordenes_servicio.txt";
const string ARCHIVO_GUIAS = "../datos/guias.txt";
const string ARCHIVO_BITACORA = "../datos/bitacora_tecnico.txt";

struct Orden {
    string id;
    string cliente;
    string equipo;
    string tipo;
    string estado;
    string hora;
};

struct PasoGuia {
    string idGuia;
    string modelo;
    int numero;
    string descripcion;
    string pieza;
    double largoTornillo;
};

vector<string> separar(const string& linea) {
    vector<string> columnas;
    string actual;
    stringstream flujo(linea);
    while (getline(flujo, actual, '|')) columnas.push_back(actual);
    if (!linea.empty() && linea.back() == '|') columnas.push_back("");
    return columnas;
}

string limpiar(const string& texto) {
    size_t inicio = texto.find_first_not_of(" \t\r\n");
    if (inicio == string::npos) return "";
    size_t fin = texto.find_last_not_of(" \t\r\n");
    return texto.substr(inicio, fin - inicio + 1);
}

bool cargarOrdenes(vector<Orden>& ordenes) {
    string origen = ARCHIVO_ORDENES_REAL;
    ifstream archivo(origen);
    if (!archivo) {
        origen = ARCHIVO_ORDENES_EJEMPLO;
        archivo.clear();
        archivo.open(origen);
    }
    if (!archivo) {
        cerr << "No se pudo abrir ordenes_servicio.txt ni su archivo de ejemplo.\n";
        return false;
    }

    string linea;
    while (getline(archivo, linea)) {
        linea = limpiar(linea);
        if (linea.empty() || linea[0] == '#') continue;
        vector<string> c = separar(linea);
        if (c.size() < 6) continue;
        Orden o{limpiar(c[0]), limpiar(c[1]), limpiar(c[2]), limpiar(c[3]), limpiar(c[4]), limpiar(c[5])};
        if (!o.id.empty() && !o.equipo.empty()) ordenes.push_back(o);
    }
    cout << "Ordenes cargadas desde: " << origen << " (" << ordenes.size() << ")\n";
    return true;
}

bool cargarGuias(vector<PasoGuia>& pasos) {
    ifstream archivo(ARCHIVO_GUIAS);
    if (!archivo) {
        cerr << "No se pudo abrir " << ARCHIVO_GUIAS << ".\n";
        return false;
    }
    string linea;
    while (getline(archivo, linea)) {
        linea = limpiar(linea);
        if (linea.empty() || linea[0] == '#') continue;
        vector<string> c = separar(linea);
        if (c.size() < 6) continue;
        try {
            PasoGuia p;
            p.idGuia = limpiar(c[0]);
            p.modelo = limpiar(c[1]);
            p.numero = stoi(limpiar(c[2]));
            p.descripcion = limpiar(c[3]);
            p.pieza = limpiar(c[4]);
            p.largoTornillo = stod(limpiar(c[5]));
            pasos.push_back(p);
        } catch (const exception&) {
            cerr << "Se omitio una linea invalida en guias.txt: " << linea << "\n";
        }
    }
    return true;
}

void mostrarGuia(const vector<PasoGuia>& guias, const string& modelo) {
    cout << "\n--- GUIA DE REPARACION: " << modelo << " ---\n";
    bool encontrada = false;
    for (const PasoGuia& p : guias) {
        if (p.modelo != modelo) continue;
        encontrada = true;
        cout << p.numero << ". " << p.descripcion
             << " | Pieza: " << p.pieza
             << " | Tornillo: " << p.largoTornillo << " mm\n";
    }
    if (!encontrada) {
        cout << "No hay una guia registrada para este modelo.\n";
    }
}

bool prepararBitacora() {
    ifstream existente(ARCHIVO_BITACORA);
    if (existente.good()) return true;
    ofstream nuevo(ARCHIVO_BITACORA);
    if (!nuevo) {
        cerr << "No se pudo crear " << ARCHIVO_BITACORA << ".\n";
        return false;
    }
    nuevo << "# orden_id|equipo|pieza|largo_tornillo|posicion|accion\n";
    return true;
}

bool registrarBitacora(const string& idOrden, const string& equipo,
                       const Pieza& pieza, const string& accion) {
    if (!prepararBitacora()) return false;
    ofstream archivo(ARCHIVO_BITACORA, ios::app);
    if (!archivo) {
        cerr << "No se pudo escribir en " << ARCHIVO_BITACORA << ".\n";
        return false;
    }
    archivo << idOrden << '|' << equipo << '|' << pieza.getTipo() << '|'
            << fixed << setprecision(1) << pieza.getLargoTornillo() << '|'
            << pieza.getPosicion() << '|' << accion << '\n';
    return true;
}

string leerTexto(const string& mensaje) {
    cout << mensaje;
    string texto;
    getline(cin, texto);
    return limpiar(texto);
}

int leerEntero(const string& mensaje) {
    while (true) {
        cout << mensaje;
        string entrada;
        getline(cin, entrada);
        try {
            size_t usados = 0;
            int valor = stoi(entrada, &usados);
            if (usados == entrada.size()) return valor;
        } catch (const exception&) {}
        cout << "Entrada no valida. Escriba un numero.\n";
    }
}

double leerDecimal(const string& mensaje) {
    while (true) {
        cout << mensaje;
        string entrada;
        getline(cin, entrada);
        replace(entrada.begin(), entrada.end(), ',', '.');
        try {
            size_t usados = 0;
            double valor = stod(entrada, &usados);
            if (usados == entrada.size() && valor >= 0) return valor;
        } catch (const exception&) {}
        cout << "Ingrese un valor numerico igual o mayor que cero.\n";
    }
}

Pieza leerPieza() {
    string tipo = leerTexto("Tipo de pieza: ");
    while (tipo.empty()) tipo = leerTexto("El tipo no puede quedar vacio. Ingrese la pieza: ");
    double largo = leerDecimal("Largo del tornillo (mm; 0 si no aplica): ");
    int posicion;
    do {
        posicion = leerEntero("Posicion de la pieza: ");
        if (posicion <= 0) cout << "La posicion debe ser mayor que cero.\n";
    } while (posicion <= 0);
    return Pieza(tipo, largo, posicion);
}

bool sonIguales(const Pieza& a, const Pieza& b) {
    return a.getTipo() == b.getTipo() &&
           fabs(a.getLargoTornillo() - b.getLargoTornillo()) < 0.001 &&
           a.getPosicion() == b.getPosicion();
}

void registrarPieza(PilaEstatica& pila, const Pieza& pieza) {
    if (pila.estaLlena()) throw overflow_error("La bandeja magnetica alcanzo su capacidad de 20 piezas.");
    pila.push(pieza);
}
void registrarPieza(PilaEnlazada& pila, const Pieza& pieza) { pila.push(pieza); }

template <typename TipoPila>
void moduloTecnico(TipoPila& pila, const Orden& orden) {
    int opcion = 0;
    do {
        cout << "\n========================================\n"
             << "          MODULO DEL TECNICO\n"
             << "Orden: " << orden.id << " | Equipo: " << orden.equipo << "\n"
             << "========================================\n"
             << "1. Registrar pieza retirada (Desarme)\n"
             << "2. Rearmar equipo\n"
             << "3. Mostrar piezas registradas\n"
             << "4. Deshacer ultimo registro de desarme\n"
             << "5. Regresar a seleccion de orden\n";
        opcion = leerEntero("Seleccione una opcion: ");

        switch (opcion) {
            case 1: {
                cout << "\n--- REGISTRAR PIEZA RETIRADA ---\n";
                try {
                    Pieza pieza = leerPieza();
                    registrarPieza(pila, pieza);
                    if (registrarBitacora(orden.id, orden.equipo, pieza, "Retirada"))
                        cout << "Pieza registrada en la pila y en la bitacora.\n";
                    else
                        cout << "ADVERTENCIA: la pieza quedo en la pila, pero no se guardo en la bitacora.\n";
                    cout << "Piezas pendientes: " << pila.tamano() << "\n";
                } catch (const overflow_error& e) {
                    cout << "ALERTA: " << e.what() << "\n";
                }
                break;
            }
            case 2: {
                cout << "\n--- MODO REARMADO ---\n";
                if (pila.estaVacia()) {
                    cout << "No hay piezas pendientes de colocar.\n";
                    break;
                }
                auto esperada = pila.peek();
                cout << "La siguiente pieza que debe colocar es:\n"
                     << "Tipo: " << esperada->getTipo() << "\n"
                     << "Largo del tornillo: " << esperada->getLargoTornillo() << " mm\n"
                     << "Posicion: " << esperada->getPosicion() << "\n";
                cout << "Ingrese los datos de la pieza que va a colocar:\n";
                Pieza colocada = leerPieza();
                if (sonIguales(*esperada, colocada)) {
                    if (registrarBitacora(orden.id, orden.equipo, *esperada, "Colocada")) {
                        pila.pop();
                        cout << "Pieza colocada y registrada correctamente.\n";
                        cout << "Piezas pendientes: " << pila.tamano() << "\n";
                    } else {
                        cout << "No se modifico la pila porque no se pudo guardar la bitacora.\n";
                    }
                } else {
                    cout << "\nALERTA: PIEZA FUERA DE ORDEN.\n"
                         << "La pieza no coincide. No se retiro ninguna pieza de la pila.\n";
                }
                break;
            }
            case 3:
                cout << "\n--- PIEZAS REGISTRADAS ---\n";
                pila.mostrar();
                cout << "Total de piezas pendientes: " << pila.tamano() << "\n";
                break;
            case 4: {
                cout << "\n--- DESHACER ULTIMO REGISTRO ---\n";
                if (pila.estaVacia()) {
                    cout << "No existen registros para deshacer.\n";
                    break;
                }
                auto ultima = pila.peek();
                if (registrarBitacora(orden.id, orden.equipo, *ultima, "Deshecha")) {
                    Pieza eliminada = pila.pop();
                    cout << "Se deshizo el registro de: " << eliminada.getTipo() << "\n";
                    cout << "Piezas restantes: " << pila.tamano() << "\n";
                } else {
                    cout << "No se modifico la pila porque no se pudo guardar la bitacora.\n";
                }
                break;
            }
            case 5:
                cout << "Regresando a seleccion de orden...\n";
                break;
            default:
                cout << "Opcion no valida.\n";
        }
    } while (opcion != 5);
}

bool esDispositivoGrande(const string& equipo) {
    string e = equipo;
    transform(e.begin(), e.end(), e.begin(), [](unsigned char c) { return static_cast<char>(tolower(c)); });
    return e.find("ipad") != string::npos || e.find("tablet") != string::npos ||
           e.find("laptop") != string::npos || e.find("notebook") != string::npos;
}

int main() {
    cout << "========================================\n"
         << "             SISTEMA REPARETEC\n"
         << "             MESA DEL TECNICO\n"
         << "========================================\n";

    vector<Orden> ordenes;
    vector<PasoGuia> guias;
    if (!cargarOrdenes(ordenes)) return 1;
    if (!cargarGuias(guias)) return 1;
    if (ordenes.empty()) {
        cout << "No hay ordenes disponibles para atender.\n";
        return 0;
    }

    int opcion = 0;
    do {
        cout << "\n========== ORDENES DEL TALLER ==========\n";
        for (size_t i = 0; i < ordenes.size(); ++i) {
            cout << i + 1 << ". " << ordenes[i].id << " | " << ordenes[i].equipo
                 << " | " << ordenes[i].estado << "\n";
        }
        cout << "0. Salir\n";
        opcion = leerEntero("Seleccione la orden que atendera: ");
        if (opcion == 0) break;
        if (opcion < 1 || opcion > static_cast<int>(ordenes.size())) {
            cout << "Seleccion no valida.\n";
            continue;
        }

        const Orden& orden = ordenes[static_cast<size_t>(opcion - 1)];
        cout << "\nOrden seleccionada: " << orden.id << "\n"
             << "Cliente: " << orden.cliente << "\n"
             << "Equipo: " << orden.equipo << "\n"
             << "Tipo de reparacion: " << orden.tipo << "\n"
             << "Estado: " << orden.estado << "\n";
        mostrarGuia(guias, orden.equipo);

        if (esDispositivoGrande(orden.equipo)) {
            cout << "\nEstructura utilizada: PILA ENLAZADA\n";
            PilaEnlazada pila;
            moduloTecnico(pila, orden);
        } else {
            cout << "\nEstructura utilizada: PILA ESTATICA (20 compartimentos)\n";
            PilaEstatica pila;
            moduloTecnico(pila, orden);
        }
    } while (opcion != 0);

    cout << "\nGracias por utilizar ReparaTec.\n";
    return 0;
}
