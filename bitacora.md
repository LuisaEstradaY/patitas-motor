# Bitácora — Motor Patitas

## MiniReto 1: nodos enlazados manualmente

Atenciones de Lola enlazadas en orden cronológico:

```text
cabeza
  |
  v
[02/02 Vacunación, $85.000] -> [15/03 Control de peso, $40.000] -> [20/05 Limpieza dental, $150.000] -> null
```

El recorrido comienza en `cabeza`, procesa el dato del nodo actual y avanza con `actual = actual.siguiente` hasta llegar a `null`. El total es `$275.000`.

Al perder el enlace del primer nodo:

```text
cabeza
  |
  v
[02/02 Vacunación] -> null      [15/03 Control] -> [20/05 Limpieza] -> null
```

El recorrido desde `cabeza` solo encuentra la vacunación. Los otros nodos pueden seguir existiendo en memoria, pero ya no son alcanzables desde `cabeza`.

## MiniReto 2: cambios de referencias al insertar

**Agregar al final**

```text
Vacía:       cabeza=null, cola=null
             -- agregar A --> cabeza=cola
                         [A] -> null

Un nodo:     cabeza=cola
                 |
                 v
                [A] -> null
             -- agregar B -->
              cabeza   cola
                 |      |
                 v      v
                [A] -> [B] -> null

Varios:      cabeza                         cola
               |                              |
               v                              v
              [A] -> [B] -> ... -> [Z] -> null
             -- agregar N -->
              [A] -> [B] -> ... -> [Z] -> [N] -> null
```

**Agregar al inicio**

```text
Vacía:       cabeza=null, cola=null
             -- agregar A --> cabeza=cola
                         [A] -> null

Un nodo:     cabeza=cola
                 |
                 v
                [A] -> null
             -- agregar N -->
              cabeza   cola
                 |      |
                 v      v
                [N] -> [A] -> null

Varios:      cabeza                         cola
               |                              |
               v                              v
              [A] -> [B] -> ... -> [Z] -> null
             -- agregar N -->
              [N] -> [A] -> [B] -> ... -> [Z] -> null
```

`agregarAlFinal` y `agregarAlInicio` solo actualizan una cantidad fija de referencias: O(1). El primer nodo es cabeza y cola. Recorrer y convertir a arreglo son O(n); consultar vacío o tamaño es O(1).

## MiniReto 3: correcciones del historial

**Eliminar cabeza**

```text
antes:    cabeza -> [A] -> [B] -> [C] -> null
después:  cabeza -------> [B] -> [C] -> null
```

**Eliminar un nodo intermedio**

```text
antes:    [A] -> [B] -> [C] -> null
después:  [A] --------> [C] -> null
```

**Eliminar cola**

```text
antes:    cabeza -> [A] -> [B] -> [C] -> null
después:  cabeza -> [A] -> [B] -> null
                            ^
                           cola
```

Buscar, insertar después de una condición y eliminar son O(n) en el peor caso. Eliminar la cola de una lista simplemente enlazada requiere recorrerla para encontrar el nodo anterior, ya que la cola no apunta hacia atrás. Después de la operación, la nueva cola conserva `siguiente === null`.

## MiniReto 4: complejidades de lista y arreglo

| Operación | Lista enlazada | Arreglo |
|---|---:|---:|
| Agregar al final | O(1), con referencia a cola | O(1) amortizado |
| Agregar al inicio | O(1) | O(n), desplaza elementos |
| Acceder a la atención número k | O(n) | O(1) |
| Buscar por condición | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n), desplaza elementos |

El registro usa un `Map` para localizar el historial de cada mascota y una lista enlazada para conservar sus atenciones en orden.

## MiniReto 5: cola FIFO

Después de encolar a Lola, Toby y Mía y desencolar una vez:

```text
frente                         final
  |                              |
  v                              v
[Toby] -> [Mía] -> null
```

Lola fue el primer turno y salió primero. `encolar` agrega después de `final`; `desencolar` avanza `frente`. Si se retira el último nodo, ambas referencias vuelven a `null`.

### Comparación de rendimiento: 100.000 turnos

`node pruebas/cola.js` mide encolar 100.000 objetos y desencolarlos todos con `console.time`. Una ejecución observada (los tiempos varían según el equipo):

| Implementación | Tiempo medido |
|---|---:|
| Cola enlazada (`encolar` + `desencolar`) | 17,843 ms |
| Arreglo (`push` + `shift`) | 816,76 ms |

| Operación | Cola enlazada | Arreglo |
|---|---:|---:|
| Encolar / `push` | O(1) | O(1) amortizado |
| Desencolar / `shift` | O(1) | O(n), desplaza los elementos restantes |
| Ver el frente | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |

La cola enlazada conserva referencias a `frente` y `final`, así que encolar y desencolar actualizan una cantidad constante de enlaces. Cada `shift()` desplaza los elementos restantes; el ciclo completo puede costar O(n²).

## MiniReto 6: prioridad y simulación manual

Cada atención dura 20 minutos y solo se puede llamar a turnos que ya llegaron. La atención en curso no se interrumpe; al quedar libre el consultorio, se atiende la urgencia pendiente más antigua y, si no hay urgencias, la consulta general más antigua.

| Orden | Mascota | Tipo | Llegada | Inicio | Espera |
|---:|---|---|---:|---:|---:|
| 1 | Toby | General | 08:00 | 08:00 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 80 min |

Promedio de urgencias: `(10 + 15 + 0) / 3 = 8,33 min`. Promedio general: `(0 + 75 + 80 + 80) / 4 = 58,75 min`.

La simulación procesa las llegadas antes de llamar al siguiente turno cuando llegada y fin de atención coinciden. Por eso Rocky, que llega a las 09:00, conserva prioridad sobre Max, que ya esperaba.

## MiniReto 7: traza de deshacer y rehacer

La pila se implementa con nodos: `apilar` y `desapilar` son O(1). En la tabla, el extremo derecho de cada pila es el tope.

| Paso | Acción | Historial de Lola | Pila deshacer | Pila rehacer |
|---:|---|---|---|---|
| 1 | Agregar A | A | agregar A | — |
| 2 | Agregar B | A, B | agregar A; agregar B | — |
| 3 | Eliminar A | B | agregar A; agregar B; eliminar A | — |
| 4 | Deshacer | A, B | agregar A; agregar B | eliminar A |
| 5 | Deshacer | A | agregar A | eliminar A; agregar B |
| 6 | Rehacer | A, B | agregar A; agregar B | eliminar A |
| 7 | Agregar C | A, B, C | agregar A; agregar B; agregar C | — |
| 8 | Rehacer | A, B, C | agregar A; agregar B; agregar C | — (sin efecto) |

Una acción nueva borra la pila de rehacer. Deshacer y rehacer con su pila vacía no cambian el historial.

## MiniReto 8: integración v0.2

| Estructura | Principio | Uso | Operaciones principales |
|---|---|---|---|
| `Nodo` | Referencias | Enlaza datos | Crear/enlazar O(1) |
| `ListaEnlazada` | Secuencial | Historial por mascota | Agregar O(1); buscar/eliminar O(n) |
| `Cola` | FIFO | Turnos de recepción | Encolar/desencolar O(1) |
| `Recepcion` | Prioridad + FIFO | Urgencias antes que generales | Registrar/llamar O(1) |
| `Pila` | LIFO | Acciones reversibles | Apilar/desapilar O(1) |
| `Editor` | Dos pilas LIFO | Deshacer/rehacer historiales | Guardar acción O(1); revertir O(n) |
| `Map` | Clave-valor | Encontrar historial por mascota | O(1) promedio |

La simulación prioriza solo entre turnos que ya llegaron. La corrección de la atención mal asignada deshace el registro equivocado y deja únicamente las siete atenciones en los historiales correspondientes. Llamar con sala vacía devuelve `null` sin fallar.

## MiniReto 9: catálogo recursivo

Las funciones recorren `subcategorias` con `for...of`; su caso base evita descender cuando la categoría no existe o no tiene hijas.

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `contarServicios` | Categoría inválida: 0; sin hijas, no hay llamadas adicionales | Contar cada subcategoría | Servicios locales + sumas hijas |
| `listarCatalogo` | Categoría inválida: no imprime | Llamar con cada hija y `nivel + 1` | Imprimir nombre, servicios y precios con `" ".repeat(...)` |
| `profundidad` | Categoría inválida: 0 | Calcular profundidad de cada hija | 1 + máximo de las profundidades hijas |

El catálogo inicial tiene 9 servicios y profundidad 3. Al añadir `Oftalmología` bajo `Consultas > Especializada`, con `Evaluación ocular` a $75.000, el conteo pasa a 10 y la profundidad a 4; las funciones lo encuentran sin cambiar su implementación.

### Traza de `contarServicios(Cirugías)`

```text
contarServicios(Cirugías)
  servicios locales: 0
  contarServicios(Esterilización)
    servicios locales: 2
    no tiene subcategorías -> retorna 2
  contarServicios(Limpieza dental)
    servicios locales: 1
    no tiene subcategorías -> retorna 1
  combina: 0 + 2 + 1
retorna 3
```

## MiniReto 10: búsqueda, rutas y paquetes

| Función | Caso base | Reducción y resultado |
|---|---|---|
| `buscarServicio` | Categoría inexistente: `null` | Examina servicios locales; visita hijas solo si aún no encontró, y retorna inmediatamente al hallar coincidencia |
| `rutaDeServicio` | Categoría inexistente: `null` | Busca en cada hija y ante éxito antepone el nombre de la categoría actual |
| `sumarServicios` | Categoría inexistente o sin datos: 0 | Suma precios locales y los subtotales de las hijas |
| `precioPaquete` | Delegado a suma de categoría | Aplica el 10 % una sola vez al subtotal completo |
| `serviciosEnRango` | Categoría inexistente: arreglo vacío | Combina servicios locales dentro del rango con resultados de cada hija |

`rutaDeServicio(catalogo, "Gata")` da `Patitas > Cirugías > Esterilización > Gata`. Un nombre inexistente, como “Peluquería”, devuelve `null`. El paquete Cirugías suma $780.000 y queda en $702.000.

Error de aplicar el descuento en cada nivel: Esterilización ($700.000) se convertiría en $630.000 y Limpieza dental ($150.000) en $135.000; después Cirugías volvería a descontar el subtotal de $765.000 y produciría **$688.500**, que es incorrecto. Se debe sumar primero ($780.000) y descontar una sola vez: **$702.000**.

El rango inclusivo de $80.000 a $150.000 en el catálogo original devuelve cinco servicios: Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina.

## MiniReto 11: operaciones recursivas en la lista

Cada auxiliar usa `nodo === null` como caso base y reduce el problema a `nodo.siguiente`.

| Operación | Iterativa: tiempo / espacio | Recursiva: tiempo / espacio |
|---|---|---|
| Contar nodos | O(n) / O(1) | O(n) / O(n) pila |
| Sumar costos | O(n) / O(1) | O(n) / O(n) pila |
| Buscar por condición | O(n) / O(1) | O(n) / O(n) pila |
| Imprimir al revés | O(n) / O(n) con pila auxiliar | O(n) / O(n) pila de llamadas |

`imprimirAlReves` primero desciende hasta el final y luego imprime durante el retorno; la pila de llamadas conserva implícitamente el orden de los nodos, sin arreglos ni pila explícita.

Las pruebas comparan tamaño, costo y búsqueda iterativos/recursivos en Lola, Toby y Mía. Al intentar `tamanioRecursivo()` sobre una lista de 100.000 nodos se produce `RangeError: Maximum call stack size exceeded`: la recursión necesita O(n) marcos de pila y el motor de JavaScript limita su profundidad.

**Decisión para el motor:** mantener tamaño, suma y búsqueda iterativos en producción, pues conservan O(1) memoria y no desbordan la pila con historiales largos. Se conserva `imprimirAlReves` recursivo como demostración requerida; para historiales masivos convendría una alternativa iterativa con memoria auxiliar explícita y controlada.

## MiniReto 12: cierre v1.0

| MiniReto | Aporte | Elección aplicada |
|---:|---|---|
| 1 | Nodo y cadena manual | `Nodo` como unidad enlazable |
| 2 | Inserciones al inicio/final | Lista con cabeza y cola |
| 3 | Buscar, insertar y eliminar | Lista con actualización de enlaces |
| 4 | Historiales por mascota | `Map` de listas enlazadas |
| 5 | Turnos FIFO | Cola basada en nodos |
| 6 | Prioridad y tiempos | Dos colas y simulación por eventos |
| 7 | Corregir cambios | Pila LIFO y `Editor` con dos pilas |
| 8 | Integrar recepción e historial | Simulación v0.2 |
| 9 | Categorías anidadas | Recorrido recursivo del catálogo |
| 10 | Rutas y paquetes | Búsqueda, ruta, suma y filtro recursivos |
| 11 | Recursión sobre historiales | Comparación con operaciones iterativas |
| 12 | Demostración final y pruebas | `demo.js`, `pruebas/todo.js` y módulos organizados |

La cola se usa donde importa el orden de llegada; la pila, para revertir la acción más reciente; la lista enlazada, para historiales secuenciales; el `Map`, para ubicar una mascota; y la recursión, para jerarquías de profundidad variable. La demostración se ejecuta con `node demo.js` y la comprobación integrada con `node pruebas/todo.js`.
