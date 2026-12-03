# CONTRATO DEL EQUIPO – PROYECTO REPARETEC

## 1. Identificación del proyecto

**Nombre:** ReparaTec

**Descripción:** Sistema para gestionar la recepción, reparación, desarme y armado de celulares, tablets y laptops. El sistema permite registrar las piezas retiradas de cada equipo y orientar al técnico durante el proceso de armado, respetando el orden de las piezas.

Los cuatro módulos compartirán información mediante archivos de texto almacenados en la carpeta `datos/`.

## 2. Responsables de los roles

| Rol | Integrante | Módulo | Tecnología |
|---|---|---|---|
| Rol 1 | Merari | Recepción del taller | C++ |
| Rol 2 | Angel | Mesa del técnico | C++ |
| Rol 3 | Letizia | Guías de reparación | React Native |
| Rol 4 | Stefany | Aplicación del cliente | React Native |

## 3. Tipos de datos abstractos (TDA)

### 3.1 Rol 1 – Recepción del taller

**Estructuras:** Cola y ColaEnlazada.

**Datos que almacenan:** Información de los equipos recibidos, identificador, cliente, equipo, tipo de reparación y estado.

**Operaciones obligatorias:**
- `enqueue(x)`: agrega un equipo a la cola.
- `dequeue()`: retira el siguiente equipo.
- `front()`: consulta el primer equipo.
- `estaVacia()`: verifica si la cola está vacía.
- `tamano()`: devuelve la cantidad de elementos.
- `mostrar()`: muestra los elementos de la cola.

### 3.2 Rol 2 – Mesa del técnico

**Estructuras:** PilaEstatica y PilaEnlazada.

**Datos que almacenan:** Piezas retiradas de los equipos, tipo de pieza, largo del tornillo y posición.

**Operaciones obligatorias:**
- `push(x)`: agrega una pieza a la pila.
- `pop()`: retira la pieza superior.
- `peek()`: consulta la pieza superior sin retirarla.
- `estaVacia()`: verifica si la pila está vacía.
- `tamano()`: devuelve la cantidad de elementos.
- `mostrar()`: muestra los elementos de la pila.

**Operaciones adicionales de PilaEstatica:**
- `estaLlena()`: verifica si la pila alcanzó su capacidad.
- `capacidad()`: devuelve la capacidad máxima.

La PilaEstatica tendrá una capacidad de 20 piezas. La PilaEnlazada se utilizará para equipos que requieran almacenar una cantidad mayor de piezas.

### 3.3 Rol 3 – Guías de reparación

**Estructura:** ListaEnlazada (con `Nodo`).

**Datos que almacena:** Identificador de guía, modelo del equipo, número de paso, descripción, pieza y largo del tornillo.

**Operaciones obligatorias:**
- `agregarAlInicio(x)`: agrega un elemento al inicio.
- `agregarAlFinal(x)`: agrega un elemento al final.
- `insertarDespuesDe(ref, x)`: inserta un elemento después de una referencia.
- `buscar(x)`: busca un elemento.
- `eliminar(x)`: elimina un elemento.
- `tamano()`: devuelve la cantidad de elementos.
- `estaVacia()`: verifica si la lista está vacía.
- `mostrar()`: muestra los elementos.
- `contarRecursivo()`: cuenta los elementos mediante recursividad.
- `mostrarAlReves()`: muestra los pasos en orden inverso mediante recursividad.

### 3.4 Rol 4 – Aplicación del cliente

**Estructuras:** PilaEnlazada y ColaEnlazada (con `Nodo`).

**PilaEnlazada:** almacena el historial de navegación entre las pantallas de la aplicación (botón Atrás propio).

**ColaEnlazada:** almacena los avisos relacionados con el estado de la reparación.

**Operaciones obligatorias de PilaEnlazada:**
- `push(x)`: agrega una pantalla a la pila.
- `pop()`: retira la pantalla superior.
- `peek()`: consulta la pantalla superior sin retirarla.
- `estaVacia()`: verifica si la pila está vacía.
- `tamano()`: devuelve la cantidad de elementos.
- `mostrar()`: muestra los elementos de la pila.

**Operaciones obligatorias de ColaEnlazada:**
- `enqueue(x)`: agrega un aviso a la cola.
- `dequeue()`: retira el siguiente aviso.
- `front()`: consulta el primer aviso.
- `estaVacia()`: verifica si la cola está vacía.
- `tamano()`: devuelve la cantidad de elementos.
- `mostrar()`: muestra los elementos de la cola.

**Pantallas de la app:** Mi equipo, Estado, Cotización e Historial.

**Avisos de la app:** Recibido, En diagnóstico, Cotización lista y Listo para recoger.

## 4. Archivos de intercambio

Formato común: un registro por línea, columnas separadas por `|`, y la primera línea empieza con `#` y nombra las columnas.

| Archivo | Columnas | Lo escribe | Lo lee |
|---|---|---|---|
| `datos/ordenes_servicio.txt` | `id\|cliente\|equipo\|tipo\|estado\|hora_recibido` | Rol 1 | Rol 4 |
| `datos/bitacora_tecnico.txt` | `orden_id\|equipo\|pieza\|largo_tornillo\|posicion\|accion` | Rol 2 | Rol 1 y Rol 4 |
| `datos/guias.txt` | `id_guia\|modelo\|num_paso\|descripcion\|pieza\|largo_tornillo_mm` | Rol 3 | Rol 2 |

Los datos de ejemplo de cada integrante están en `datos/ejemplo/`.

## 5. Cambios al contrato

Después del Avance 1, nadie cambia un nombre de este contrato sin avisar al equipo y anotar la fecha del cambio.

**Fecha de elaboración:** 1 de diciembre de 2026 y completado el 2 de diciembre de 2026S

**Aprobación de los integrantes:** __________________
