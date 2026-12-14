# Informe técnico – Sección del Rol 1

**Autora:** Heydi Reyes – [Número de cuenta] · **Módulo:** Recepción del taller (`rol1_cpp_cola/`, C++17)

---

## 1. Qué construí

El módulo de recepción es el que utiliza el personal de mostrador del taller **ReparaTec** para registrar, clasificar, atender, cerrar y entregar órdenes de servicio. El sistema organiza los equipos pendientes mediante tres colas independientes según el tipo de reparación (`pantalla`, `bateria` y `software`) siguiendo la política **FIFO (*First-In, First-Out*)**, garantizando que los equipos se atiendan en estricto orden de llegada.

**Flujo del programa (opciones de consola en `main.cpp`):**
1. Cargar órdenes desde `datos/ordenes_servicio.txt`.
2. Registrar equipo nuevo.
3. Atender siguiente equipo por tipo de reparación.
4. Cerrar órdenes verificando la bitácora del técnico (`datos/bitacora_tecnico.txt`).
5. Marcar equipo entregado.
6. Ver estado de las colas.
7. Reporte general.
0. Salir.

---

## 2. Estructura de datos

Se implementaron dos variantes de cola sin utilizar `std::queue` ni contenedores prohibidos para la estructura principal:

* **`Cola` (`Cola.h`):** cola circular basada en arreglo dinámico con índices `frente`, `final`, `cantidad` y `capacidad`, reutilizando posiciones mediante aritmética modular.
* **`ColaEnlazada` (`ColaEnlazada.h`):** cola dinámica basada en nodos enlazados con punteros privados al frente y al final y contador de elementos. Mantener el puntero al final evita recorrer toda la lista al encolar.

| Operación | Qué hace | Complejidad |
| :--- | :--- | :---: |
| `enqueue(x)` | Inserta una orden al final de la cola (actualiza `final`) | $O(1)$ |
| `dequeue()` | Extrae y devuelve la orden del frente (actualiza `frente`) | $O(1)$ |
| `peek()` / `frente()` | Consulta la orden del frente sin retirarla | $O(1)$ |
| `estaVacia()` | Indica si la cola no tiene órdenes en espera | $O(1)$ |
| `estaLlena()` | Indica si alcanzó la capacidad (en `Cola` circular) | $O(1)$ |
| `tamano()` | Devuelve la cantidad de órdenes actualmente en cola | $O(1)$ |

**Casos límite cubiertos:** cola vacía (`dequeue`/`peek` retornan vacío o falso sin fallar), un solo elemento (`frente` y `final` quedan nulos o reiniciados al extraer), cola llena en `Cola` circular, validación de horas (la hora de atención no puede ser anterior a la hora de recibido), prevención de órdenes duplicadas al recargar el archivo y crecimiento ilimitado en `ColaEnlazada`.

---

## 3. Decisiones de diseño

* **Tres colas independientes por especialidad:** separar las órdenes en `pantalla`, `bateria` y `software` evita que reparaciones rápidas de software queden bloqueadas detrás de cambios de pantalla complejos, manteniendo justicia FIFO dentro de cada especialidad.
* **`ColaEnlazada` para evitar desbordamientos en recepción:** aunque la cola circular ofrece excelente localidad de caché, `ColaEnlazada` elimina el límite fijo de capacidad en horas pico de recepción manteniendo inserciones y extracciones en $O(1)$.
* **Descarte de `std::vector::erase(begin())`:** usar un vector estándar retirando elementos del inicio obliga a desplazar todos los elementos restantes en memoria en cada atención ($O(n)$ por operación), degradando el rendimiento al crecer el volumen de órdenes.
* **Sincronización directa con `datos/ordenes_servicio.txt`:** cada cambio de estado (`Recibido` $\rightarrow$ `En diagnóstico` $\rightarrow$ `Listo para recoger` $\rightarrow$ `Entregado`) persiste inmediatamente en el archivo compartido para mantener coherencia entre módulos.

---

## 4. Archivo de intercambio

`datos/ordenes_servicio.txt` – lo crea, actualiza y lee el Rol 1 para llevar el control de estados y tiempos del taller. Una línea por orden, columnas separadas por `|`, primera línea de encabezado con `#`:

```text
# id|cliente|equipo|tipo|estado|hora_recibido|hora_atencion
O-001|Carlos Mejía|Samsung A14|pantalla|Entregado|08:05|09:00
O-003|José Martínez|Xiaomi Redmi 10|software|Recibido|08:20|
```

* **Lectura (opción 1):** carga las órdenes existentes y encola únicamente aquellas cuyo estado es `Recibido` según su tipo de reparación.
* **Cierre con bitácora (opción 4):** lee `datos/bitacora_tecnico.txt` generado por el Rol 2; si una orden en estado `En diagnóstico` tiene todas sus piezas retiradas debidamente rearmadas, pasa automáticamente a `Listo para recoger`.

---

## 5. Pruebas

Se validaron tanto las pruebas unitarias de la estructura (`pruebas.cpp`) como el flujo completo de extremo a extremo en consola (`main.exe`): carga inicial desde `datos/ordenes_servicio.txt`, prevención de duplicados, atención FIFO por tipo (`pantalla`, `bateria`, `software`), rechazo de horas inválidas, cierre automático leyendo una bitácora de prueba, marcado de entrega (`O-001` y `O-004` en estado `Entregado`) y generación de reporte de métricas.

---

## 6. Experimento Big O

Tiempo total en milisegundos (ms) para ejecutar $n$ inserciones (`enqueue` / `push_back`) y $n$ extracciones (`dequeue` / `erase(begin)`) en C++17 (`experimento.cpp`) con $n = 1{,}000$, $10{,}000$ y $50{,}000$:

| Estructura / Operación | Esperado (por op.) | $n = 1{,}000$ (ms) | $n = 10{,}000$ (ms) | $n = 50{,}000$ (ms) | Comportamiento |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `Cola` circular (`enqueue` + `dequeue`) | $O(1)$ | 0.396 | 4.099 | 17.036 | Lineal $O(n)$ total |
| `ColaEnlazada` (`enqueue` + `dequeue`) | $O(1)$ | 0.654 | 9.816 | 34.073 | Lineal $O(n)$ total |
| `vector::erase(begin())` (ingenua) | $O(n)$ | 84.658 | 6,377.392 | [Completar valor] | Cuadrático $O(n^2)$ total |

* **Análisis de resultados:** al multiplicar $n$ por 5 (de $10{,}000$ a $50{,}000$), `Cola` circular pasa de `4.099 ms` a `17.036 ms` (~4.1×) y `ColaEnlazada` de `9.816 ms` a `34.073 ms` (~3.5×), confirmando que cada operación individual es $O(1)$. `Cola` circular resulta aproximadamente 2× más rápida por usar memoria contigua sin asignaciones dinámicas (`new`/`delete`) por nodo.
* **Contraste con `vector::erase(begin())`:** al multiplicar $n$ por 10 (de $1{,}000$ a $10{,}000$), el tiempo se dispara ~75× (de `84.658 ms` a `6,377.392 ms`), demostrando el costo cuadrático $O(n^2)$ de desplazar elementos al frente en cada extracción.

---

## 7. Cómo se une con los demás módulos

* **Integración con Rol 2 (Mesa del técnico):** el técnico atiende las órdenes marcadas en `En diagnóstico` por el Rol 1 y registra el desarme/rearmado en `datos/bitacora_tecnico.txt`; posteriormente, la opción 4 del Rol 1 lee dicha bitácora para cambiar la orden a `Listo para recoger`.
* **Integración con Rol 3 y Rol 4:** los equipos registrados en `datos/ordenes_servicio.txt` (como `O-001` Samsung A14) corresponden a los modelos documentados en `datos/guias.txt` (Rol 3) y cuyos estados son consultados por el cliente en la app del Rol 4.
* **Observación de integración actual:** el flujo de cierre se validó exitosamente con archivo de bitácora de prueba; queda pendiente únicamente que el compañero del Rol 2 actualice `datos/bitacora_tecnico.txt` con los IDs `O-00X` y acciones de rearmado definitivos.

---

## 8. Capturas

**Carga de órdenes y atención FIFO por tipo (opciones 1 y 3)**

![Carga y atención FIFO](Capturas_rol1/op1y3.png)

**Cierre automático de órdenes con bitácora y entrega (opciones 4 y 5)**

![Cierre con bitácora y entrega](Capturas_rol1/Op4y5.png)

**Reporte general de métricas del taller (opción 7)**

![Reporte general](Capturas_rol1/op7.png)

**Ejecución del experimento Big O (`experimento.exe`)**

![Experimento Big O](Capturas_rol1/experimento.png)