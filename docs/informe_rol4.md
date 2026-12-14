# Informe técnico: Rol 4, App del cliente

**Proyecto:** ReparaTec
**Autor:** Stefany Nallely Madrid Ponce - 62411438
**Equipo:** Grupo 4
**Fecha:** 13 de diciembre de 2026

## 1. Descripción de mi módulo

Mi módulo es la app que usa el cliente del taller, hecha en React Native con Expo (JavaScript). Con ella el cliente elige su equipo, sigue el avance de la reparación, recibe avisos, aprueba o rechaza la cotización y consulta las piezas que el técnico registró al desarmar su equipo.

La app tiene cinco pantallas: Mi equipo, Estado, Cotización, Historial y Pruebas y Big O. Usa dos estructuras de datos programadas desde cero, sin librerías: una `PilaEnlazada` para el botón Atrás y una `ColaEnlazada` para la bandeja de avisos.

## 2. Estructuras de datos

### 2.1 Nodo

Cada elemento de la pila y de la cola vive en un `Nodo`, que guarda un valor y una referencia al nodo siguiente. Los atributos son privados (`#valor` y `#siguiente`) y se acceden con getters y un setter.

```
[ valor | siguiente ] --> [ valor | siguiente ] --> null
```

### 2.2 PilaEnlazada

- **Atributos privados:** `#tope` (nodo de arriba) y `#tam` (cantidad de elementos).
- **Operaciones:** `push(x)`, `pop()`, `peek()`, `estaVacia()`, `tamano()` y `mostrar()`.
- **Casos límite:** `pop` con la pila vacía lanza un error; `peek` con la pila vacía devuelve `null`.

Traza de ejemplo con `push(A)`, `push(B)`, `push(C)` y luego `pop()`:

```
push(A):  tope --> [A] --> null
push(B):  tope --> [B] --> [A] --> null
push(C):  tope --> [C] --> [B] --> [A] --> null
pop():    devuelve C;  tope --> [B] --> [A] --> null
```

### 2.3 ColaEnlazada

- **Atributos privados:** `#frente` (primer nodo), `#final` (último nodo) y `#tam`.
- **Operaciones:** `enqueue(x)`, `dequeue()`, `front()`, `estaVacia()`, `tamano()` y `mostrar()`.
- **Casos límite:** `dequeue` con la cola vacía lanza un error; `front` con la cola vacía devuelve `null`.
- **Detalle importante:** cuando `dequeue` deja la cola vacía, `#final` también se pone en `null`. Si no se hiciera, `#final` seguiría apuntando a un nodo que ya salió, y el siguiente `enqueue` enlazaría el nuevo nodo a un nodo fantasma.

Traza de ejemplo con `enqueue(X)`, `enqueue(Y)`, `enqueue(Z)` y luego dos `dequeue()`:

```
enqueue(X):  frente --> [X] <-- final
enqueue(Y):  frente --> [X] --> [Y] <-- final
enqueue(Z):  frente --> [X] --> [Y] --> [Z] <-- final
dequeue():   devuelve X;  frente --> [Y] --> [Z] <-- final
dequeue():   devuelve Y;  frente --> [Z] <-- final
```

### 2.4 Sobre el caso "llena"

La pila y la cola enlazadas no tienen capacidad máxima, porque cada elemento es un nodo nuevo en memoria. Por eso el caso "llena" no aplica y mis pruebas cubren vacía, un solo elemento y varios elementos.

## 3. Decisiones de diseño

**Pila para el botón Atrás.** Lo último que el cliente visitó es lo primero a lo que debe volver, que es el comportamiento LIFO de una pila. Cada vez que se abre una pantalla se hace `push` de su nombre, y al tocar Atrás se hace `pop` y se muestra el nuevo `peek`. El botón se desactiva cuando la pila tiene un solo elemento. No uso el historial de React Navigation, como exige el enunciado.

**Cola para los avisos.** Los avisos (Recibido, En diagnóstico, Cotización lista, Listo para recoger) deben leerse en el orden en que llegaron, que es el comportamiento FIFO de una cola. Cada cambio de estado hace `enqueue` y el botón "Leer siguiente aviso" hace `dequeue`.

**Sin atajos de JavaScript.** La cola no usa `shift` ni `unshift`. Esos métodos solo aparecen en el experimento Big O, para comparar.

## 4. Funcionalidad de la app

1. **Mi equipo:** el cliente pega el contenido de `ordenes_servicio.txt` y `bitacora_tecnico.txt`, toca Importar y elige su equipo de la lista.
2. **Estado:** muestra las cuatro etapas de la reparación y la bandeja de avisos con el siguiente aviso a leer. Los botones "Taller: ..." simulan los cambios de estado que enviaría el taller.
3. **Cotización:** muestra el total y permite Aprobar o Rechazar. Al aprobar, el estado pasa a "Listo para recoger" y llega el aviso correspondiente.
4. **Historial:** muestra las decisiones tomadas y las piezas que el técnico registró en la bitácora para el equipo elegido.
5. **Pruebas y Big O:** ejecuta las pruebas de casos límite y el experimento de complejidad.

## 5. Integración con los otros módulos

Mi app lee dos archivos de texto con el formato del contrato (un registro por línea, columnas separadas por `|`, primera línea con `#`):

| Archivo | Lo escribe | Columnas que uso |
|---|---|---|
| `ordenes_servicio.txt` | Rol 1 (Recepción) | id, cliente, equipo, tipo, estado, hora_recibido |
| `bitacora_tecnico.txt` | Rol 2 (Mesa del técnico) | orden_id, equipo, pieza, largo_tornillo, posicion, accion |

La función `parsear` separa las líneas y las columnas y convierte cada registro en un objeto, usando los nombres de la primera línea. Así la app no depende del orden de las columnas.

**Cómo se unen los dos archivos.** Las órdenes usan identificadores como `O-001` y la bitácora usa `OS001`. Para relacionarlos, la app compara solo los dígitos de cada identificador. Para la demo se acordó con el equipo [completar: que ambos archivos usen los mismos equipos e identificadores].

**Cotización.** El archivo de órdenes no trae una columna de cotización, por lo que la app usa precios de ejemplo por tipo de reparación (pantalla L 850, batería L 400, software L 250). Si el Rol 1 agrega la columna `cotizacion`, la app usa ese valor automáticamente.

## 6. Pruebas de casos límite

La pantalla "Pruebas y Big O" ejecuta 22 pruebas sobre mi pila y mi cola, mostrando lo esperado al lado de lo obtenido. Resultado: **22 de 22 correctas**.

| Estructura | Casos cubiertos |
|---|---|
| PilaEnlazada | vacía (`estaVacia`, `tamano`, `pop`, `peek`, `mostrar`), un elemento, tres elementos, vaciada de nuevo |
| ColaEnlazada | vacía (`estaVacia`, `dequeue`, `front`, `mostrar`), un elemento, tres elementos, vaciada y reutilizada |

![Pantalla de pruebas con 22 de 22 correctas](capturas/pruebas_bigo.png)

*Figura 1. Pantalla Pruebas y Big O: 22 de 22 pruebas correctas, con lo esperado al lado de lo obtenido.*

## 7. Análisis Big O

### 7.1 Complejidad por operación

| Operación | Complejidad | Por qué |
|---|---|---|
| `push`, `pop`, `peek` | O(1) | Solo tocan el tope, sin recorrer nodos. |
| `enqueue` | O(1) | Se enlaza al final usando `#final`, sin recorrer la cola. |
| `dequeue`, `front` | O(1) | Solo tocan el frente. |
| `estaVacia`, `tamano` | O(1) | Se leen directamente, `tamano` con el contador `#tam`. |
| `mostrar` | O(n) | Recorre todos los nodos. |
| `shift` en un arreglo | O(n) | Mueve todos los elementos una posición. |

### 7.2 Experimento

Medí el tiempo de hacer n inserciones seguidas de n extracciones en mi cola enlazada, en mi pila enlazada y en un arreglo de JavaScript usando `shift`, con tres tamaños de n. Los tiempos están en milisegundos y se midieron en el navegador de la computadora (versión web de Expo).

| n | ColaEnlazada (ms) | PilaEnlazada (ms) | Arreglo con shift (ms) |
|---|---|---|---|
| 1,000 | 0.20 | 0.30 | 0.40 |
| 5,000 | 1.00 | 3.20 | 2.30 |
| 200,000 | 35.90 | 21.10 | 2,519.40 |

![Tabla del experimento Big O](capturas/pruebas_bigo.png)

*Figura 2. Resultado del experimento Big O en la app (n = 1,000, 5,000 y 200,000).*

[Insertar aquí la gráfica hecha en Excel con los tres valores de n]

### 7.3 Explicación

Entre n = 5,000 y n = 200,000 (40 veces más datos), el tiempo de mi cola pasó de 1.00 ms a 35.90 ms y el de mi pila de 3.20 ms a 21.10 ms. Crecen más o menos en proporción a n, como corresponde a n operaciones de costo O(1). El arreglo con `shift` pasó de 2.30 ms a 2,519.40 ms, más de 1,000 veces más, porque cada `shift` es O(n) y n extracciones cuestan O(n²) en total.

Con n = 1,000 y n = 5,000 el arreglo con `shift` se mide parecido a mis estructuras, porque con arreglos pequeños el costo de mover elementos es del orden del ruido de la medición. La diferencia aparece con n grande. Durante las pruebas en el celular, con n = 100,000 la aplicación se congeló al usar `shift`, lo que confirma que es O(n) por operación; por eso las mediciones finales se hicieron en el navegador.

## 8. Dificultades y aprendizajes

- **Getter que se llamaba a sí mismo.** En `Nodo`, escribir `return this.siguiente` dentro del getter `siguiente` provocó el error "Maximum call stack size exceeded". La corrección fue devolver el atributo privado: `return this.#siguiente`.
- **Vaciar la cola.** Hay que poner `#final = null` cuando `dequeue` deja la cola vacía, para que el siguiente `enqueue` funcione bien.
- **Datos entre módulos.** Los archivos de los otros roles usaban identificadores distintos (`O-001` y `OS001`). Se resolvió comparando solo los dígitos y acordando el formato con el equipo.

## 9. Capturas de la app

![Mi equipo con los archivos importados](capturas/mi_equipo_importar.png)

*Figura 3. Mi equipo: los dos archivos pegados, con su contador de registros y las columnas detectadas.*

![Estado con la bandeja de avisos](capturas/estado.png)

*Figura 4. Estado: las cuatro etapas de la reparación y la bandeja de avisos (ColaEnlazada) con el siguiente aviso a leer.*

![Cotización aprobada](capturas/cotizacion.png)

*Figura 5. Cotización aprobada para la orden O-008. La línea "Pila de pantallas" del encabezado muestra Cotizacion → MiEquipo.*

![Historial con decisiones y piezas](capturas/historial.png)

*Figura 6. Historial: decisiones tomadas y piezas registradas por el técnico. El encabezado muestra Historial → MiEquipo.*

![Mi equipo con la lista de equipos](capturas/mi_equipo_lista.png)

*Figura 7. Mi equipo: lista de equipos para elegir. La línea "Pila de pantallas" cambia al navegar: MiEquipo, Estado → MiEquipo, Cotizacion → MiEquipo (Figuras 4 y 5).*
