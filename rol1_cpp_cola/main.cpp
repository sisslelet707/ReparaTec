#include <iostream>
#include <fstream>
#include <string>
#include <vector>
#include "ColaEnlazada.h"
using namespace std;

ColaEnlazada colaPantalla, colaBateria, colaSoftware;

// Parte una linea "a|b|c" en pedazos.
vector<string> separar(const string& linea) {
    vector<string> partes;
    string actual;
    for (char ch : linea) {
        if (ch == '|') { partes.push_back(actual); actual.clear(); }
        else actual += ch;
    }
    partes.push_back(actual);
    return partes;
}

ColaEnlazada* colaDeTipo(const string& tipo) {
    if (tipo == "pantalla") return &colaPantalla;
    if (tipo == "bateria") return &colaBateria;
    if (tipo == "software") return &colaSoftware;
    return nullptr;
}

string leerLinea(const string& pregunta) {
    cout << pregunta;
    string texto;
    getline(cin, texto);
    return texto;
}

string elegirTipo() {
    cout << "Tipo de reparacion: 1) pantalla  2) bateria  3) software" << endl;
    string op = leerLinea("Elige: ");
    if (op == "1") return "pantalla";
    if (op == "2") return "bateria";
    if (op == "3") return "software";
    return "";
}

// Mete una linea del archivo en la cola de su tipo.
bool registrarLinea(const string& linea) {
    vector<string> p = separar(linea);
    if (p.size() < 6) return false;
    ColaEnlazada* cola = colaDeTipo(p[3]);
    if (cola == nullptr) return false;
    cola->enqueue(linea);
    return true;
}

void cargarEjemplo() {
    ifstream archivo("../datos/ejemplo/ordenes_servicio.txt");
    if (!archivo) {
        cout << "No pude abrir el archivo. Corre el programa desde la carpeta rol1_cpp_cola." << endl;
        return;
    }
    string linea;
    int cargados = 0;
    while (getline(archivo, linea)) {
        if (!linea.empty() && linea.back() == '\r') linea.pop_back();
        if (linea.empty() || linea[0] == '#') continue;   // salta el encabezado
        if (registrarLinea(linea)) cargados++;
    }
    cout << cargados << " equipos cargados." << endl;
}

void registrarNuevo() {
    string id = leerLinea("ID (ej. O-009): ");
    string cliente = leerLinea("Cliente: ");
    string equipo = leerLinea("Equipo: ");
    string tipo = elegirTipo();
    if (tipo.empty()) { cout << "Tipo invalido." << endl; return; }
    string hora = leerLinea("Hora de llegada (HH:MM): ");
    registrarLinea(id + "|" + cliente + "|" + equipo + "|" + tipo + "|Recibido|" + hora);
    cout << "Equipo registrado en la cola de " << tipo << "." << endl;
}

void atenderSiguiente() {
    string tipo = elegirTipo();
    ColaEnlazada* cola = colaDeTipo(tipo);
    if (cola == nullptr) { cout << "Tipo invalido." << endl; return; }
    if (cola->estaVacia()) {
        cout << "No hay equipos esperando en " << tipo << "." << endl;
        return;
    }
    vector<string> p = separar(cola->dequeue());
    cout << "Asignado al tecnico: " << p[0] << " - " << p[2]
         << " de " << p[1] << " (llego a las " << p[5] << ")" << endl;
}

void mostrarEstado() {
    cout << "\n--- Pantalla (" << colaPantalla.tamano() << ") ---" << endl;
    colaPantalla.mostrar();
    cout << "--- Bateria (" << colaBateria.tamano() << ") ---" << endl;
    colaBateria.mostrar();
    cout << "--- Software (" << colaSoftware.tamano() << ") ---" << endl;
    colaSoftware.mostrar();
}

int main() {
    string op = "";
    while (op != "0") {
        cout << "\n=== RECEPCION DEL TALLER - ReparaTec ===" << endl;
        cout << "1. Cargar datos de ejemplo" << endl;
        cout << "2. Registrar equipo nuevo" << endl;
        cout << "3. Atender siguiente equipo" << endl;
        cout << "4. Ver estado de las colas" << endl;
        cout << "0. Salir" << endl;
        op = leerLinea("Opcion: ");

        if (op == "1") cargarEjemplo();
        else if (op == "2") registrarNuevo();
        else if (op == "3") atenderSiguiente();
        else if (op == "4") mostrarEstado();
        else if (op != "0") cout << "Opcion invalida." << endl;
    }
    cout << "Hasta luego." << endl;
    return 0;
}