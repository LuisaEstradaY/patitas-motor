# Patitas Motor

Proyecto educativo de historiales clínicos veterinarios. Empieza con nodos enlazados manualmente y evoluciona a una lista enlazada y un registro de historiales por mascota.

## Estructura

- `src/Nodo.js`: nodo que almacena una atención y una referencia al siguiente nodo.
- `src/ListaEnlazada.js`: lista enlazada con cabeza, cola, tamaño, inserción, búsqueda, eliminación y recorrido.
- `src/RegistroClinico.js`: registro que administra una lista enlazada por mascota.
- `src/reporte.js`: carga los historiales de Lola, Toby y Mía e imprime atenciones, totales y última vacunación.
- `pruebas/nodos.js`: ejemplo de nodos enlazados manualmente y recorrido.
- `pruebas/lista.js`: pruebas de inserciones y casos borde de búsqueda, inserción y eliminación.
- `bitacora.md`: diagramas, explicación del enlace perdido y análisis de complejidad.

## Requisitos

Node.js. No se necesitan dependencias externas.

## Ejecución

Desde la raíz del proyecto:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node src/reporte.js
```

`pruebas/lista.js` usa las aserciones integradas de Node.js y termina con error si una comprobación falla.
