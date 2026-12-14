#include <iostream>
#include <iomanip>
#include <chrono>
#include <vector>
#include <string>
#include "Cola.h"
#include "ColaEnlazada.h"
using namespace std;
using namespace std::chrono;

double msDesde(steady_clock::time_point ini) {
    return duration<double, milli>(steady_clock::now() - ini).count();
}

double probarCola(int n) {
    Cola c(n);
    auto ini = steady_clock::now();
    for (int i = 0; i < n; i++) c.enqueue("x");
    for (int i = 0; i < n; i++) c.dequeue();
    return msDesde(ini);
}

double probarEnlazada(int n) {
    ColaEnlazada c;
    auto ini = steady_clock::now();
    for (int i = 0; i < n; i++) c.enqueue("x");
    for (int i = 0; i < n; i++) c.dequeue();
    return msDesde(ini);
}

// Cola ingenua: sacar del frente mueve todos los elementos (solo para comparar).
double probarVector(int n) {
    vector<string> v;
    auto ini = steady_clock::now();
    for (int i = 0; i < n; i++) v.push_back("x");
    for (int i = 0; i < n; i++) v.erase(v.begin());
    return msDesde(ini);
}

int main() {
    int tamanos[3] = {1000, 10000, 50000};
    cout << fixed << setprecision(3);
    cout << left << setw(10) << "n" << setw(26) << "Cola circular (ms)"
         << setw(26) << "ColaEnlazada (ms)" << "vector erase(begin) (ms)" << endl;
    for (int n : tamanos) {
        cout << left << setw(10) << n << setw(26) << probarCola(n)
             << setw(26) << probarEnlazada(n) << probarVector(n) << endl;
    }
    return 0;
}