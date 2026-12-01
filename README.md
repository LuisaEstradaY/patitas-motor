# Patitas Motor v0.2

Proyecto educativo de historiales clínicos veterinarios. Empieza con nodos enlazados manualmente y evoluciona a una lista enlazada y un registro de historiales por mascota.

## Estructura

- `src/Nodo.js`: nodo que almacena una atención y una referencia al siguiente nodo.
- `src/ListaEnlazada.js`: lista enlazada con cabeza, cola, tamaño, inserción, búsqueda, eliminación y recorrido.
- `src/RegistroClinico.js`: registro que administra una lista enlazada por mascota.
- `src/Cola.js`: cola FIFO enlazada para turnos.
- `src/Recepcion.js`: recepción con prioridad de urgencias y FIFO por tipo.
- `src/Pila.js`: pila enlazada LIFO.
- `src/Editor.js`: edición de historiales con deshacer y rehacer.
- `src/reporte.js`: carga los historiales de Lola, Toby y Mía e imprime atenciones, totales y última vacunación.
- `src/simulacion.js`: simulación de llegadas, prioridades, tiempos de espera y registro de atenciones.
- `pruebas/nodos.js`: ejemplo de nodos enlazados manualmente y recorrido.
- `pruebas/lista.js`: pruebas de inserciones y casos borde de búsqueda, inserción y eliminación.
- `pruebas/cola.js`, `pruebas/recepcion.js`, `pruebas/editor.js`, `pruebas/simulacion.js`: pruebas de cola, prioridad, deshacer/rehacer e integración.
- `bitacora.md`: diagramas, explicación del enlace perdido y análisis de complejidad.

## Requisitos

Node.js. No se necesitan dependencias externas.

## Ejecución

Desde la raíz del proyecto:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/recepcion.js
node pruebas/editor.js
node pruebas/simulacion.js
node src/reporte.js
node src/simulacion.js
```

Las pruebas usan las aserciones integradas de Node.js y terminan con error si una comprobación falla. `pruebas/cola.js` también compara el tiempo total de 100.000 encolados y desencolados con una cola enlazada y con `push`/`shift`; las mediciones varían según el equipo.
