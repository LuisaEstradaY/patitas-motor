# Motor Patitas v1.0

Motor educativo para historiales clínicos veterinarios, recepción con prioridad de urgencias, corrección de registros y catálogo recursivo de servicios. El proyecto está escrito en JavaScript con módulos CommonJS, sin dependencias externas.

## Estructura del proyecto

- `src/estructuras/`: `Nodo`, `ListaEnlazada`, `Cola` y `Pila`.
- `src/dominio/`: `RegistroClinico`, `Recepcion`, `Editor` y el catálogo con sus funciones recursivas.
- `demo.js`: demostración integrada del catálogo, la recepción, las correcciones y los historiales.
- `pruebas/`: pruebas manuales automatizadas por estructura y flujo.
- `bitacora.md`: diagramas, cálculos, trazas recursivas y análisis de complejidad.

Los módulos anteriores en `src/` se conservan como rutas de compatibilidad; las implementaciones oficiales están organizadas en `estructuras/` y `dominio/`.

## Ejecutar

Desde la raíz del proyecto:

```bash
node demo.js
node pruebas/todo.js
```

Pruebas más detalladas:

```bash
node pruebas/catalogo.js
node pruebas/recursion.js
node pruebas/cola.js
node pruebas/editor.js
node pruebas/recepcion.js
node pruebas/simulacion.js
node src/reporte.js
```

`pruebas/todo.js` imprime `OK` o `FALLA` para cada comprobación. `pruebas/recursion.js` comprueba el desbordamiento esperado al recorrer recursivamente 100.000 nodos. `pruebas/cola.js` mide 100.000 encolados y desencolados; los tiempos cambian según el equipo.

## Estructuras y complejidad

| Estructura | Operaciones principales | Complejidad |
|---|---|---|
| `Nodo` | Crear nodo, enlazar `siguiente` | O(1) tiempo y espacio por nodo |
| `ListaEnlazada` | Agregar al inicio/final | O(1) tiempo y espacio |
| `ListaEnlazada` | Buscar, insertar después de un nodo, eliminar | O(n) tiempo, O(1) espacio iterativo |
| `ListaEnlazada` | Recorrer, contar costo iterativamente | O(n) tiempo, O(1) espacio |
| `ListaEnlazada` | `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo` | O(n) tiempo y O(n) espacio de pila |
| `ListaEnlazada` | `imprimirAlReves` | O(n) tiempo y O(n) espacio de pila |
| `Cola` | Encolar, desencolar, ver frente, consultar tamaño | O(1) tiempo y espacio adicional O(1) por operación |
| `Pila` | Apilar, desapilar, ver tope, consultar tamaño | O(1) tiempo y espacio adicional O(1) por operación |
| `Map` de `RegistroClinico` | Registrar y obtener historial por mascota | O(1) promedio para localizar la clave |
| `Recepcion` | Registrar llegada, llamar siguiente | O(1), usando colas FIFO para urgencias y generales |
| `Editor` | Agregar acción | O(1); borrar pila de rehacer puede costar O(k) para k acciones descartadas |
| `Editor` | Eliminar, deshacer o rehacer una atención | O(n) en el peor caso por actualizar/buscar en la lista |
| Catálogo recursivo | Contar, listar, buscar, obtener ruta, profundidad, precio de paquete | O(n) tiempo y O(h) pila, donde h es la profundidad |
| Catálogo recursivo | Filtrar servicios por rango | O(n + r) tiempo y O(h + r) espacio, con r resultados |

La cola resuelve la regla FIFO de recepción; la pila conserva el orden LIFO de las acciones reversibles; la lista enlazada mantiene cada historial secuencialmente; el `Map` indexa historiales por mascota; y la recursión permite procesar categorías y subcategorías de cualquier profundidad.
