#include <iostream>
#include <fstream>
#include <iomanip>
#include <string>
#include <vector>
#include <map>
#include <cctype>
#include "ColaEnlazada.h"
using namespace std;

const string ARCHIVO_ORDENES  = "../datos/ordenes_servicio.txt";
const string ARCHIVO_EJEMPLO  = "../datos/ejemplo/ordenes_servicio.txt";
const string ARCHIVO_BITACORA ="../datos/bitacora_tecnico.txt";

const string RECIBIDO    = "Recibido";
const string DIAGNOSTICO = "En diagnóstico";
const string LISTO       = "Listo para recoger";
const string ENTREGADO   = "Entregado";

struct Orden {
    string id, cliente, equipo, tipo, estado, horaRecibido, horaAtencion;
};

vector<Orden> ordenes;   // todas las ordenes (para escribir el archivo y el reporte)
ColaEnlazada colaPantalla, colaBateria, colaSoftware;   // solo guardan el id

// ---------- utilidades ----------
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

// Convierte "HH:MM" a minutos. Devuelve -1 si el formato es invalido.
int aMinutos(const string& hhmm) {
    if (hhmm.size() != 5 || hhmm[2] != ':') return -1;
    try {
        int h = stoi(hhmm.substr(0, 2));
        int m = stoi(hhmm.substr(3, 2));
        if (h > 23 || m > 59) return -1;
        return h * 60 + m;
    } catch (...) {
        return -1;
    }
}

// Quita el \r de Windows y salta lineas vacias o de encabezado (#).
bool lineaUtil(string& linea) {
    if (!linea.empty() && linea.back() == '\r') linea.pop_back();
    return !linea.empty() && linea[0] != '#';
}

Orden* buscarOrden(const string& id) {
    for (Orden& o : ordenes) {
        if (o.id == id) return &o;
    }
    return nullptr;
}

// ---------- archivos ----------
// Escribe datos/ordenes_servicio.txt con el estado actual.
void guardarArchivo() {
    ofstream archivo(ARCHIVO_ORDENES);
    if (!archivo) {
        cout << "No pude escribir " << ARCHIVO_ORDENES << endl;
        return;
    }
    archivo << "# id|cliente|equipo|tipo|estado|hora_recibido|hora_atencion\n";
    for (const Orden& o : ordenes) {
        archivo << o.id << "|" << o.cliente << "|" << o.equipo << "|" << o.tipo << "|"
                << o.estado << "|" << o.horaRecibido << "|" << o.horaAtencion << "\n";
    }
}

// Lee las ordenes: primero el archivo real, y si no existe, el de ejemplo.
// Las que siguen en "Recibido" vuelven a su cola.
void cargarOrdenes() {
    if (!ordenes.empty()) { cout << "Ya hay datos cargados." << endl; return; }

    string origen = ARCHIVO_ORDENES;
    ifstream archivo(origen);
    if (!archivo) {
        origen = ARCHIVO_EJEMPLO;
        archivo.open(origen);
    }
    if (!archivo) {
        cout << "No encontre los archivos. Corre el programa desde la carpeta rol1_cpp_cola." << endl;
        return;
    }

    string linea;
    while (getline(archivo, linea)) {
        if (!lineaUtil(linea)) continue;
        vector<string> p = separar(linea);
        if (p.size() < 6 || colaDeTipo(p[3]) == nullptr) continue;

        Orden o;
        o.id = p[0]; o.cliente = p[1]; o.equipo = p[2]; o.tipo = p[3];
        o.estado = p[4]; o.horaRecibido = p[5];
        o.horaAtencion = (p.size() >= 7) ? p[6] : "";
        ordenes.push_back(o);
        if (o.estado == RECIBIDO) colaDeTipo(o.tipo)->enqueue(o.id);
    }
    cout << ordenes.size() << " ordenes cargadas desde " << origen << endl;
    guardarArchivo();   // deja creado datos/ordenes_servicio.txt con las 7 columnas
}

// ---------- funciones del rol ----------
void registrarNuevo() {
    Orden o;
    o.id = leerLinea("ID (ej. O-009): ");
    if (o.id.empty() || buscarOrden(o.id) != nullptr) {
        cout << "El ID esta vacio o ya existe." << endl;
        return;
    }
    o.cliente = leerLinea("Cliente: ");
    o.equipo = leerLinea("Equipo: ");
    o.tipo = elegirTipo();
    if (o.tipo.empty()) { cout << "Tipo invalido." << endl; return; }
    do {
        o.horaRecibido = leerLinea("Hora de llegada (HH:MM): ");
    } while (aMinutos(o.horaRecibido) < 0);
    o.estado = RECIBIDO;
    o.horaAtencion = "";

    ordenes.push_back(o);
    colaDeTipo(o.tipo)->enqueue(o.id);
    guardarArchivo();
    cout << "Equipo registrado en la cola de " << o.tipo << "." << endl;
}

void atenderSiguiente() {
    string tipo = elegirTipo();
    ColaEnlazada* cola = colaDeTipo(tipo);
    if (cola == nullptr) { cout << "Tipo invalido." << endl; return; }
    if (cola->estaVacia()) {
        cout << "No hay equipos esperando en " << tipo << "." << endl;
        return;
    }

    string id = cola->dequeue();
    Orden* o = buscarOrden(id);
    if (o == nullptr) return;

    string hora;
    int minLlegada = aMinutos(o->horaRecibido);
    int minAtencion = -1;
   do {
    hora = leerLinea("Hora de atencion (HH:MM): ");
    minAtencion = aMinutos(hora);
    if (minAtencion >= 0 && minLlegada >= 0 && minAtencion < minLlegada) {
        cout << "La hora de atencion no puede ser menor a la de llegada (" << o->horaRecibido << ")." << endl;
        minAtencion = -1;
    }
} while (minAtencion < 0);

    o->estado = DIAGNOSTICO;
    o->horaAtencion = hora;
    guardarArchivo();
    cout << "Asignado al tecnico: " << o->id << " - " << o->equipo
         << " de " << o->cliente << endl;
}

// Palabras que se buscan en la columna "accion" (en minusculas).
// AJUSTAR si el Rol 2 usa otras palabras en la bitacora.
const vector<string> PALABRAS_DESARME  = {"retirad", "desarm"};
const vector<string> PALABRAS_REARMADO = {"coloc", "rearm", "instal"};
const vector<string> PALABRAS_DESHACER = {"deshac", "deshech", "anulad"};

string minusculas(string s) {
    for (char& c : s) c = tolower((unsigned char)c);
    return s;
}

bool contieneAlguna(const string& texto, const vector<string>& palabras) {
    for (const string& p : palabras) {
        if (texto.find(p) != string::npos) return true;
    }
    return false;
}

// Una orden se cierra cuando todas las piezas desarmadas ya fueron rearmadas.
void cerrarConBitacora() {
    ifstream archivo(ARCHIVO_BITACORA);
    if (!archivo) {
        cout << "No encontre " << ARCHIVO_BITACORA
             << ". Pidele a tu companero del Rol 2 que la suba a datos/." << endl;
        return;
    }

    map<string, int> desarmadas, rearmadas;
    string linea;
    while (getline(archivo, linea)) {
        if (!lineaUtil(linea)) continue;
        vector<string> p = separar(linea);   // orden_id|equipo|pieza|largo_tornillo|posicion|accion
        if (p.size() < 6) continue;
        string accion = minusculas(p[5]);
        if (contieneAlguna(accion, PALABRAS_REARMADO)) rearmadas[p[0]]++;
        else if (contieneAlguna(accion, PALABRAS_DESHACER)) { if (desarmadas[p[0]] > 0) desarmadas[p[0]]--; }
        else if (contieneAlguna(accion, PALABRAS_DESARME)) desarmadas[p[0]]++;
    }

    int cerradas = 0;
    for (Orden& o : ordenes) {
        if (o.estado != DIAGNOSTICO) continue;
        int d = desarmadas[o.id], r = rearmadas[o.id];
        if (d > 0 && r >= d) { o.estado = LISTO; cerradas++; }
    }
    guardarArchivo();
    cout << cerradas << " ordenes marcadas como listas para recoger." << endl;
}

void marcarEntregado() {
    string id = leerLinea("ID del equipo a entregar: ");
    Orden* o = buscarOrden(id);
    if (o == nullptr) { cout << "No existe esa orden." << endl; return; }
    if (o->estado != LISTO) {
        cout << "Esa orden esta en '" << o->estado << "', todavia no esta lista para recoger." << endl;
        return;
    }
    o->estado = ENTREGADO;
    guardarArchivo();
    cout << "Equipo " << o->id << " entregado a " << o->cliente << "." << endl;
}

void mostrarEstado() {
    cout << "\n--- Pantalla (" << colaPantalla.tamano() << ") ---" << endl;
    colaPantalla.mostrar();
    cout << "--- Bateria (" << colaBateria.tamano() << ") ---" << endl;
    colaBateria.mostrar();
    cout << "--- Software (" << colaSoftware.tamano() << ") ---" << endl;
    colaSoftware.mostrar();
}

// Pendientes (aun en "Recibido") y espera promedio (llegada -> atencion) por tipo.
void reporte() {
    string tipos[3] = {"pantalla", "bateria", "software"};
    cout << "\n=== REPORTE DE LA RECEPCION ===" << endl;
    for (const string& tipo : tipos) {
        int pendientes = 0, medidos = 0, suma = 0;
        for (const Orden& o : ordenes) {
            if (o.tipo != tipo) continue;
            if (o.estado == RECIBIDO) pendientes++;
            int llegada = aMinutos(o.horaRecibido);
            int atencion = aMinutos(o.horaAtencion);
            if (llegada >= 0 && atencion >= llegada) {
                suma += atencion - llegada;
                medidos++;
            }
        }
        cout << tipo << ": " << pendientes << " pendientes | espera promedio: ";
        if (medidos == 0) cout << "sin datos";
        else cout << fixed << setprecision(1) << (double)suma / medidos << " min";
        cout << endl;
    }
}

int main() {
    string op = "";
    while (op != "0") {
        cout << "\n=== RECEPCION DEL TALLER - ReparaTec ===" << endl;
        cout << "1. Cargar ordenes" << endl;
        cout << "2. Registrar equipo nuevo" << endl;
        cout << "3. Atender siguiente equipo" << endl;
        cout << "4. Cerrar ordenes con la bitacora del tecnico" << endl;
        cout << "5. Marcar equipo entregado" << endl;
        cout << "6. Ver estado de las colas" << endl;
        cout << "7. Reporte" << endl;
        cout << "0. Salir" << endl;
        op = leerLinea("Opcion: ");

        if (op == "1") cargarOrdenes();
        else if (op == "2") registrarNuevo();
        else if (op == "3") atenderSiguiente();
        else if (op == "4") cerrarConBitacora();
        else if (op == "5") marcarEntregado();
        else if (op == "6") mostrarEstado();
        else if (op == "7") reporte();
        else if (op != "0") cout << "Opcion invalida." << endl;
    }
    cout << "Hasta luego." << endl;
    return 0;
}