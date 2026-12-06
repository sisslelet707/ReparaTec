#include <iostream>
#include <string>
#include "Cola.h"
#include "ColaEnlazada.h"
using namespace std;

int total = 0, fallos = 0;

void verificar(const string& caso, const string& esperado, const string& obtenido) {
    total++;
    bool ok = (esperado == obtenido);
    if (!ok) fallos++;
    cout << (ok ? "[OK]    " : "[FALLO] ") << caso
         << " | esperado: " << esperado << " | obtenido: " << obtenido << endl;
}

string b(bool x) { return x ? "true" : "false"; }

// Intenta dequeue; si lanza error devuelve "error".
template <typename C>
string intentarDequeue(C& c) {
    try { return c.dequeue(); }
    catch (const exception&) { return "error"; }
}

// Pruebas que valen para las dos colas.
template <typename C>
void probarComun(const string& nombre) {
    cout << "\n=== " << nombre << " ===" << endl;
    C c;

    // Caso: vacia
    verificar("vacia: estaVacia", "true", b(c.estaVacia()));
    verificar("vacia: tamano", "0", to_string(c.tamano()));
    verificar("vacia: dequeue lanza error", "error", intentarDequeue(c));
    verificar("valor no existe: front en vacia devuelve vacio", "", c.front());

    // Caso: un solo elemento
    c.enqueue("O-001");
    verificar("un elemento: front", "O-001", c.front());
    verificar("un elemento: tamano", "1", to_string(c.tamano()));
    verificar("un elemento: dequeue", "O-001", intentarDequeue(c));
    verificar("un elemento: queda vacia", "true", b(c.estaVacia()));

    // Orden de llegada (FIFO)
    c.enqueue("A"); c.enqueue("B"); c.enqueue("C");
    verificar("FIFO: tamano", "3", to_string(c.tamano()));
    verificar("FIFO: sale A", "A", intentarDequeue(c));
    verificar("FIFO: sale B", "B", intentarDequeue(c));
    verificar("FIFO: sale C", "C", intentarDequeue(c));
}

// Solo la cola con arreglo tiene limite.
void probarLlena() {
    cout << "\n=== Cola (arreglo): llena ===" << endl;
    Cola c(3);
    c.enqueue("1"); c.enqueue("2"); c.enqueue("3");
    verificar("llena: tamano", "3", to_string(c.tamano()));

    string r = "sin error";
    try { c.enqueue("4"); } catch (const exception&) { r = "error"; }
    verificar("llena: enqueue lanza error", "error", r);

    // Prueba de la cola circular: se libera un espacio y se reutiliza.
    c.dequeue();
    c.enqueue("4");
    verificar("circular: front despues de reusar espacio", "2", c.front());
    verificar("circular: tamano", "3", to_string(c.tamano()));
}

int main() {
    probarComun<Cola>("Cola (arreglo)");
    probarComun<ColaEnlazada>("ColaEnlazada (nodos)");
    probarLlena();

    cout << "\nResultado: " << (total - fallos) << " de " << total << " pruebas correctas." << endl;
    return 0;
}