#ifndef PIEZA_H
#define PIEZA_H

#include <string>

class Pieza {
private:
    std::string tipo;
    double largoTornillo;
    int posicion;

public:
    // Constructor de la pieza
    Pieza()
        : tipo(""), largoTornillo(0.0), posicion(0) {}

    // Constructor con los datos de la pieza
    Pieza(std::string tipo, double largoTornillo, int posicion)
        : tipo(tipo), largoTornillo(largoTornillo), posicion(posicion) {}

    // Obtiene el tipo de pieza
    std::string getTipo() const {
        return tipo;
    }

    // Obtiene el largo del tornillo
    double getLargoTornillo() const {
        return largoTornillo;
    }

    // Obtiene la posicion de la pieza
    int getPosicion() const {
        return posicion;
    }

    // Modifica el tipo de pieza
    void setTipo(std::string tipo) {
        this->tipo = tipo;
    }

    // Modifica el largo del tornillo
    void setLargoTornillo(double largoTornillo) {
        this->largoTornillo = largoTornillo;
    }

    // Modifica la posicion de la pieza
    void setPosicion(int posicion) {
        this->posicion = posicion;
    }
};

#endif