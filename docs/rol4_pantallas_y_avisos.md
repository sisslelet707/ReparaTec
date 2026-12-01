# Rol 4 · App del cliente · ReparaTec

## Pantallas
1. Mi equipo: datos del equipo y del cliente, e importación de archivos.
2. Estado: avance de la reparación y bandeja de avisos.
3. Cotización: monto y botones Aprobar / Rechazar.
4. Historial: decisiones tomadas y piezas registradas por el técnico.

## Avisos (ColaEnlazada)
1. Recibido
2. En diagnóstico
3. Cotización lista
4. Listo para recoger

## Estructuras
- PilaEnlazada: historial de pantallas (botón Atrás propio).
- ColaEnlazada: bandeja de avisos.

## Archivos
- Lee datos/ordenes_servicio.txt (Rol 1)
- Lee datos/bitacora_tecnico.txt (Rol 2)