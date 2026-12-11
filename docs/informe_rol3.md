Informe técnico – Sección del Rol 3

Autora: Sissle Letizia Garcia Aguilar - 62411008 · Módulo: Guías de reparación (app del negocio, React Native / Expo, JavaScript)

1. Qué construí

La app del negocio es la que usa el personal del taller para manejar las guías de desarme de cada modelo de equipo. Cada guía es una lista enlazada: cada nodo es un paso (pieza, descripción y largo del tornillo). La app dibuja los nodos en pantalla, genera la guía de armado en orden inverso con recursión, permite agregar, eliminar y buscar pasos, y exporta el archivo datos/guias.txt que lee el Rol 2 (mesa del técnico).

Pantallas: Guías (nodos, formularios y exportación), Armado (pila de llamadas de mostrarAlReves), Pruebas (casos límite) y Big O (experimento).

2. Estructura de datos

Nodo: guarda un valor y una referencia siguiente. Atributos privados con #.

ListaEnlazada: atributos privados #cabeza, #cola y #cantidad. Usar la cola evita recorrer la lista para agregar al final.
Operación	         Qué hace	                                                    Complejidad
agregarAlInicio(x)	 Nuevo nodo antes de la cabeza	                                   O(1)
agregarAlFinal(x)	 Nuevo nodo después de la cola	                                   O(1)
insertarDespuesDe(ref, x)	Inserta tras el nodo ref; false si no existe	           O(n)
buscar(x)	          Devuelve el valor o null	                                      O(n)
eliminar(x)	          Quita el nodo; false si no existe; actualiza cabeza y cola	   O(n)
tamano(), estaVacia() Consultas	                                                       O(1)
mostrar()	           Arreglo con los valores de cabeza a cola	                      O(n)
contarRecursivo()	 Cuenta nodos con recursión	                                      O(n)
mostrarAlReves()	 Valores en orden inverso con recursión	                           O(n)

Casos límite cubiertos: lista vacía, un solo elemento, valor que no existe, eliminar el primero y el último (cabeza y cola quedan correctas) y muchos elementos (la lista enlazada no tiene capacidad máxima, por eso el caso "llena" se cubre con 500 elementos).

Recursión. contarRecursivo baja hasta null (caso base) y suma 1 al regresar. mostrarAlReves baja hasta el final y agrega cada valor al regresar, por eso la salida queda invertida. La pantalla Armado dibuja la pila de llamadas evento por evento con trazaMostrarAlReves().

3. Decisiones de diseño
-Condiciones en lugar de valores. buscar, eliminar, insertarDespuesDe y contarRecursivo aceptan además una función condición. Así se busca "el paso que menciona una pieza" y se cuentan los tornillos (contarRecursivo(p => p.largo_tornillo_mm > 0)) sin cambiar los nombres del contrato.

-mostrarAlReves en un solo recorrido. Mi primera versión copiaba el arreglo en cada llamada recursiva (O(n²)); la cambié para que solo agregue al final del mismo arreglo (O(n)).

-El archivo manda. Al insertar o eliminar, el texto de guias.txt se regenera a partir de la lista y se vuelve a leer, así la pantalla y el archivo siempre coinciden. Los pasos se renumeran de 1 a n.

-Las pantallas conservan su estado al cambiar de pestaña (por ejemplo, el avance de la pila de llamadas).

-Sin librerías prohibidas: la lista no usa shift, unshift ni estructuras del lenguaje; solo nodos y referencias.

4. Archivo de intercambio

datos/guias.txt – lo escribe el Rol 3 y lo lee el Rol 2. Una línea por paso, columnas separadas por |, primera línea con #:

# id_guia|modelo|num_paso|descripcion|pieza|largo_tornillo_mm
G-001|Samsung A14|3|Retirar los tornillos de las placas superior e inferior|Tornillo placa|3.0
Exportar: botón Compartir guias.txt (comparte el texto para que el Rol 2 lo guarde en datos/).
Importar: se pega el texto del archivo en el cuadro de la app y las guías se actualizan.
5. Pruebas

La pantalla Pruebas corre 36 pruebas y muestra, para cada una, la salida esperada al lado de la obtenida: lista vacía, un solo elemento, valor que no existe, varios elementos (cabeza y cola), muchos elementos y búsqueda/conteo con condición. Resultado: 36 de 36 correctas.

6. Experimento Big O

Tiempo promedio por operación en microsegundos (µs), medido en el emulador. Se usaron listas de números con n = 1000, 2000 y 4000, y se tomó la mejor de 5 tandas para reducir el ruido.

Operación	Esperado	n = 1000	n = 2000	n = 4000	Razón (4000 / 1000)
agregarAlInicio	O(1)	1.11	     0.96	        1.16	              1.0
agregarAlFinal	O(1)	0.93	     0.87	        0.59	              0.6
buscar (no existe)O(n)	305.1	     553.2	       1100.0	              3.6
contarRecursivo	O(n)	221.6	     318.4	        628.3	              2.8
mostrarAlReves	O(n)	236.8	      529.4	        1112.9	              4.7

-Como n se multiplica por 4, una operación O(1) mantiene su tiempo (razón cercana o menor que 1) y una O(n) lo multiplica casi por 4. agregarAlInicio y agregarAlFinal solo cambian punteros (cabeza o cola). buscar, contarRecursivo y mostrarAlReves visitan los nodos uno por uno, y las dos recursivas además apilan una llamada por nodo (O(n) de memoria de pila). En las O(1) los tiempos son tan pequeños que varían por ruido.

7. Cómo se une con los demás módulos
El Rol 2 lee datos/guias.txt para guiar el rearmado; el modelo de cada guía coincide con los equipos de las órdenes del Rol 1 (la primera guía es el Samsung A14, que es la orden O-001).
En la demostración: la app muestra la guía de desarme del modelo, agrega un paso (de 6 a 7) y genera la guía de armado al revés.

## 8. Capturas

**Guías de desarme y de armado**

![Guías de desarme y de armado](Capturas_rol3/guia_nodos.png)

**Búsqueda resaltando un paso**

![Búsqueda resaltando un paso](Capturas_rol3/busqueda.png)

**Agregar un paso: antes**

![Antes de insertar un paso](Capturas_rol3/agregarpasosantes.png)

**Agregar un paso: después**

![Paso insertado](Capturas_rol3/Insertarpasohecho.png)

**Pila de llamadas de mostrarAlReves**

![Pila de llamadas](Capturas_rol3/armadopila.png)

**Pruebas: 36 de 36 correctas**

![Pruebas](Capturas_rol3/prueba_36.png)

**Experimento Big O**

![Big O antes de ejecutar](Capturas_rol3/BigOantes.png)

![Big O después de ejecutar](Capturas_rol3/BigOdespues.png)