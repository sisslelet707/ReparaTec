# Informe técnico -- Sección del Rol 2

**Proyecto:** ReparaTec
**Integrante:** Angel Wilfredo Villeda Cano - 62451182
**Módulo:** Mesa del técnico (C++, consola)
**Equipo:** Grupo 4
**Fecha:** 13 de diciembre de 2026

## 1. Qué construí

El módulo Mesa del Técnico permite registrar y organizar las piezas
retiradas durante la reparación de celulares, tablets y laptops. Su
objetivo es conservar el orden de las piezas y los tornillos durante el
desarme y guiar el rearmado para evitar colocar una pieza fuera de
secuencia.

Se desarrollaron dos estructuras de datos tipo pila: `PilaEstatica` y
`PilaEnlazada`. Ambas siguen el principio LIFO (*Last In, First Out*):
el último elemento que ingresa es el primero que sale.

El programa cuenta con un menú de consola para seleccionar órdenes de
servicio, consultar guías de reparación y registrar los movimientos del
técnico.

## 2. Estructuras de datos

### 2.1. Pieza y nodo

Cada pieza registrada contiene el tipo de pieza, el largo del tornillo y
su posición. La estructura `Nodo` almacena una pieza y una referencia al
siguiente nodo para construir la pila enlazada.

### 2.2. PilaEstatica

`PilaEstatica` utiliza un arreglo con capacidad fija de 20 elementos,
que representa la bandeja magnética de 20 compartimentos.

  Operación       Qué hace                                         Complejidad
  --------------- ---------------------------------------------- -------------
  `push(x)`       Inserta una pieza en la cima si hay espacio.            O(1)
  `pop()`         Retira y devuelve la pieza superior.                    O(1)
  `peek()`        Consulta la pieza superior sin retirarla.               O(1)
  `estaVacia()`   Comprueba si la pila está vacía.                        O(1)
  `tamano()`      Devuelve la cantidad de elementos.                      O(1)
  `mostrar()`     Recorre y muestra los elementos.                        O(n)
  `estaLlena()`   Comprueba si alcanzó su capacidad máxima.               O(1)
  `capacidad()`   Devuelve la capacidad de la pila.                       O(1)

Cuando la bandeja alcanza los 20 elementos, el programa rechaza la
siguiente inserción y muestra una alerta de capacidad máxima.

### 2.3. PilaEnlazada

`PilaEnlazada` utiliza nodos enlazados dinámicamente. Se utiliza para
equipos como laptops y tablets, que pueden requerir registrar más piezas
de las que caben en la bandeja estática.

  Operación       Qué hace                                    Complejidad
  --------------- ----------------------------------------- -------------
  `push(x)`       Inserta un nodo en la cima.                        O(1)
  `pop()`         Retira el nodo superior.                           O(1)
  `peek()`        Consulta el elemento superior.                     O(1)
  `estaVacia()`   Comprueba si está vacía.                           O(1)
  `tamano()`      Devuelve la cantidad de elementos.                 O(1)
  `mostrar()`     Recorre los nodos y muestra sus piezas.            O(n)

La pila enlazada no tiene una capacidad fija de 20 elementos; su límite
depende de la memoria disponible. La implementación incluye destructor
para liberar los nodos.

## 3. Decisiones de diseño

-   **Dos implementaciones:** la pila estática representa la bandeja
    magnética limitada; la enlazada permite trabajar con equipos que
    requieren almacenar más piezas.
-   **Rearmado inverso:** la última pieza registrada durante el desarme
    queda en la cima y debe ser la primera en colocarse. Se consulta con
    `peek()` y se retira con `pop()` después de confirmar que
    corresponde a la pieza esperada.
-   **Validación:** antes de retirar una pieza, el programa compara el
    tipo, el largo del tornillo y la posición. Si no coinciden, muestra
    una alerta y conserva los elementos de la pila.
-   **Deshacer:** permite retirar el último registro de desarme y
    registrar la acción correspondiente en la bitácora.

## 4. Funcionalidad del módulo

El menú de consola permite:

1.  Seleccionar una orden de servicio.
2.  Consultar la guía de reparación disponible para el modelo.
3.  Registrar una pieza retirada mediante `push`.
4.  Consultar la siguiente pieza que debe colocarse mediante `peek`.
5.  Confirmar el rearmado y retirar la pieza mediante `pop`.
6.  Mostrar las piezas registradas y su cantidad.
7.  Deshacer el último registro de desarme.

Cuando el técnico intenta colocar una pieza diferente a la que está en
la cima, el programa muestra la alerta **"Pieza fuera de orden"** y no
retira ningún elemento.

## 5. Archivos de intercambio

El módulo utiliza archivos de texto ubicados en la carpeta `datos/`.

  ------------------------------------------------------------------------------
  Archivo                        Quién lo escribe        Uso en el Rol 2
  ------------------------------ ----------------------- -----------------------
  `datos/ordenes_servicio.txt`   Rol 1                   Lee las órdenes para
                                                         seleccionar el equipo y
                                                         consultar sus datos.

  `datos/guias.txt`              Rol 3                   Lee las guías de
                                                         desarme
                                                         correspondientes al
                                                         modelo.

  `datos/bitacora_tecnico.txt`   Rol 2                   Registra las acciones
                                                         realizadas por el
                                                         técnico.
  ------------------------------------------------------------------------------

La bitácora utiliza el encabezado:

``` text
# orden_id|equipo|pieza|largo_tornillo|posicion|accion
```

Cada movimiento se agrega como una línea con el identificador de la
orden, el equipo, la pieza, el largo del tornillo, la posición y la
acción. Las acciones registradas incluyen `Retirada`, `Colocada` y
`Deshecha`.

Los identificadores utilizados por el módulo siguen el formato `O-001`,
para relacionarse con las órdenes de servicio y los registros
consultados por los demás módulos.

## 6. Pruebas de casos límite

Se ejecutó `PruebasPilas.cpp` para comprobar las operaciones de las dos
implementaciones y sus casos límite. El resultado fue **20 de 20 pruebas
aprobadas**.

  Área evaluada                           Pruebas aprobadas
  ------------------------------------- -------------------
  Operaciones básicas de PilaEstatica                     7
  Operaciones básicas de PilaEnlazada                     7
  Pruebas de capacidad                                    4
  Detección de pieza fuera de orden                       2
  **Total**                                    **20 de 20**

Casos comprobados:

-   Pila vacía y tamaño inicial igual a cero.
-   `peek()` en una pila vacía.
-   `pop()` en una pila vacía genera una excepción.
-   Inserción, consulta y extracción de un elemento.
-   La pila estática alcanza su capacidad de 20 elementos.
-   La pila estática rechaza el elemento número 21.
-   La pila enlazada admite más de 20 elementos.
-   `peek()` devuelve la última pieza insertada.
-   Se rechaza una pieza diferente a la esperada.
-   La pila conserva sus elementos después de un intento de rearmado
    incorrecto.

**Resultado:** todas las pruebas ejecutadas fueron aprobadas.

## 7. Experimento Big O

Se ejecutó `ExperimentoBigO.cpp` con tres cantidades de elementos para
medir el tiempo de inserción de un lote de piezas y el tiempo de mostrar
los elementos.

    Cantidad de elementos (n)   Push del lote (µs)   Mostrar (µs)
  --------------------------- -------------------- --------------
                        1,000                  296          1,546
                        5,000                1,087          3,633
                       10,000                1,486          7,052

### 7.1. Complejidad por operación

  Operación             Complejidad Explicación
  ------------------- ------------- -----------------------------------------------------
  `push` individual            O(1) Inserta directamente en la cima.
  `pop`                        O(1) Retira el elemento superior.
  `peek`                       O(1) Consulta el elemento superior sin recorrer la pila.
  `estaVacia`                  O(1) Consulta el estado de la estructura.
  `tamano`                     O(1) Consulta el contador de elementos.
  `mostrar`                    O(n) Recorre los elementos para presentarlos.

La columna Push del experimento corresponde al tiempo total de insertar
un lote de elementos; no representa el tiempo de una sola inserción. Por
ello, el tiempo total del lote aumenta con la cantidad insertada, aunque
cada operación individual `push` tenga complejidad O(1).


## 8. Integración con los otros módulos

El Rol 2 recibe las órdenes de servicio generadas por el Rol 1 y
consulta las guías de reparación escritas por el Rol 3. Durante el
trabajo del técnico, registra en `datos/bitacora_tecnico.txt` las piezas
retiradas, colocadas o cuyo registro fue deshecho.

La bitácora permite que el Rol 1 consulte los movimientos del técnico
para el seguimiento y cierre de las órdenes. El Rol 4 utiliza los datos
de las órdenes y de la bitácora para mostrar al cliente información
relacionada con su reparación.

Para la integración, los identificadores de orden deben conservar el
mismo formato en los archivos relacionados, por ejemplo `O-001`.

## 9. Conclusiones

La implementación del módulo Mesa del Técnico permitió aplicar las
estructuras de datos tipo pila a un proceso de reparación de
dispositivos electrónicos.

La `PilaEstatica` representa la bandeja magnética de 20 compartimentos y
controla su capacidad máxima. La `PilaEnlazada` permite registrar una
cantidad mayor de piezas para equipos que requieren un proceso de
desarme más extenso.

Las pruebas confirmaron el funcionamiento de las operaciones
principales, el control de capacidad y la validación del orden de
rearmado. Además, el intercambio de archivos permite conectar el módulo
con las órdenes de servicio y las guías de reparación del proyecto.

Finalmente, el experimento Big O permitió observar el crecimiento del
tiempo de ejecución de las operaciones medidas y relacionarlo con su
complejidad teórica.

## 10. Evidencias

### Evidencia 1. Menú principal y selección de una orden

![Menú principal y selección de una orden](Capturas_rol2/1_MenuPrincipalySelecciondeUnaOrden.jpg)

### Evidencia 2. Guía de reparación cargada

![Guía de reparación cargada](Capturas_rol2/2_GuiadeReparacionCargada.jpg)

### Evidencia 3. Registro y visualización de piezas

![Registro y visualización de piezas](Capturas_rol2/3_RegistroyVisualizaciondePiezas.jpg)

### Evidencia 4. Alerta de pieza fuera de orden

![Alerta de pieza fuera de orden](Capturas_rol2/4_AlertadePiezaFueradeOrden.jpg)

### Evidencia 5. Resultado de pruebas de capacidad

![Resultado de pruebas de capacidad](Capturas_rol2/5_ResultadoPruebasCapacidad.jpg)

### Evidencia 6. Resultado de pruebas de pila enlazada

![Resultado de pruebas de pila enlazada](Capturas_rol2/5_ResultadoPruebasPilaEnlazada.jpg)

### Evidencia 7. Resultado de pruebas de pila estática

![Resultado de pruebas de pila estática](Capturas_rol2/5_ResultadoPruebasPilaEstatica.jpg)

### Evidencia 8. Gráfica del experimento Big O

![Gráfica del experimento Big O](Capturas_rol2/6_GraficaDelExperimentoBigO.jpg)

### Evidencia 9. Contenido de la bitácora del técnico

![Contenido de la bitácora del técnico](Capturas_rol2/7_ContenidoDeBitacoraTecnico.jpg)