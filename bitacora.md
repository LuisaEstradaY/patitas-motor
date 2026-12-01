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

El recorrido desde `cabeza` solo encuentra la vacunación. Los otros nodos siguen existiendo en memoria mientras haya referencias a ellos, pero ya no son alcanzables desde `cabeza`; el historial queda desconectado y no se puede recorrer desde su inicio.

## MiniReto 2: cambios de referencias al insertar

**Agregar al final**

```text
Vacía:       cabeza=null, cola=null
             -- agregar A --> cabeza=cola
                         [A] -> null

Un nodo:     cabeza                 cola
               |                    |
               v                    v
              [A] -> null    -- agregar B -->
               |                    |
               v                    v
              [A] ----------------> [B] -> null

Varios:      cabeza                         cola
               |                              |
               v                              v
              [A] -> [B] -> ... -> [Z] -> null
                                         -- agregar N -->
              [A] -> [B] -> ... -> [Z] -> [N] -> null
               ^                               ^
             cabeza                           cola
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
              cabeza                         cola
                 |                              |
                 v                              v
                [N] -> [A] -> [B] -> ... -> [Z] -> null
```

`agregarAlFinal` y `agregarAlInicio` solo actualizan un número fijo de referencias; ambos son **O(1)**. El primer nodo es a la vez cabeza y cola. `recorrer` y `aArreglo` son **O(n)**; `estaVacia` y `obtenerTamanio` son **O(1)**.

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

`buscar`, `insertarDespuesDe` y `eliminar` son **O(n)** en el peor caso porque pueden recorrer la lista. Eliminar la cola de una lista simplemente enlazada requiere recorrerla para encontrar el nodo anterior: la cola no tiene una referencia hacia atrás. La lista conserva `cola.siguiente = null` después de la operación.

## MiniReto 4: complejidades

| Operación | Lista enlazada | Arreglo |
|---|---:|---:|
| Agregar al final | O(1), manteniendo referencia a cola | O(1) amortizado |
| Agregar al inicio | O(1) | O(n), hay que desplazar elementos |
| Acceder a la atención número k | O(n) | O(1) |
| Buscar por condición | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n), hay que desplazar elementos |

El registro usa un `Map` para localizar el historial de cada mascota y una `ListaEnlazada` para mantener sus atenciones en orden de registro.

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

Se mide el ciclo completo de encolar 100.000 objetos y desencolarlos todos con `console.time` en `node pruebas/cola.js`. Las cifras son las observadas al ejecutar el script y pueden variar según el equipo:

| Implementación | Tiempo medido |
|---|---:|
| Cola enlazada (`encolar` + `desencolar`) | 39,309 ms |
| Arreglo (`push` + `shift`) | 866,376 ms |

| Operación | Cola enlazada | Arreglo |
|---|---:|---:|
| Encolar / `push` | O(1) | O(1) amortizado |
| Desencolar / `shift` | O(1) | O(n), desplaza los elementos restantes |
| Ver el frente | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |

La cola enlazada conserva referencias a `frente` y `final`, así que encolar y desencolar actualizan una cantidad constante de enlaces. `shift()` mueve los elementos que quedan; por eso una secuencia completa de 100.000 extracciones puede crecer cuadráticamente, aunque el tiempo concreto depende de la optimización del motor de JavaScript.

## MiniReto 6: prioridad y simulación manual

Cada atención dura 20 minutos y solo se puede llamar a turnos que ya llegaron. El servicio no se interrumpe; al quedar libre el consultorio, se atiende primero la urgencia pendiente más antigua y, si no hay urgencias, la consulta general más antigua.

| Orden | Mascota | Tipo | Llegada | Inicio | Espera |
|---:|---|---|---:|---:|---:|
| 1 | Toby | General | 08:00 | 08:00 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 80 min |

Promedio de urgencias: `(10 + 15 + 0) / 3 = 8,33 min`. Promedio de consultas generales: `(0 + 75 + 80 + 80) / 4 = 58,75 min`.

La simulación procesa los eventos en orden temporal y registra las llegadas antes de llamar al siguiente turno cuando ambas cosas ocurren al mismo minuto. Así Rocky, que llega a las 09:00, conserva prioridad sobre Max, que ya esperaba.

## MiniReto 7: traza de deshacer y rehacer

La pila se implementa con nodos: `apilar` y `desapilar` son O(1), sin desplazar elementos. En la tabla, el extremo derecho de cada pila es el tope.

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

Una acción nueva borra la pila de rehacer. Deshacer y rehacer con su pila vacía devuelven `false` y no cambian el historial.

## MiniReto 8: estructuras integradas en v0.2

| Estructura | Principio | Uso en Patitas | Operaciones principales |
|---|---|---|---|
| `Nodo` | Referencia secuencial | Enlaza un dato con el siguiente | Crear y enlazar: O(1) |
| `ListaEnlazada` | Secuencial | Historial clínico por mascota | Agregar al inicio/final: O(1); buscar/eliminar: O(n) |
| `Cola` | FIFO | Turnos de recepción | Encolar/desencolar/frente/tamaño: O(1) |
| Dos colas en `Recepcion` | Prioridad + FIFO | Atiende urgencias antes que generales, manteniendo orden interno | Registrar/llamar: O(1) |
| `Pila` | LIFO | Historial de acciones reversibles | Apilar/desapilar/tope/tamaño: O(1) |
| Dos pilas en `Editor` | LIFO | Deshacer y rehacer cambios clínicos | Guardar acción: O(1); revertir una edición en la lista: O(n) |
| `Map` del registro | Búsqueda por clave | Localiza historial por mascota | Consultar/crear por nombre: O(1) promedio |

La simulación final compara el reporte calculado con la traza manual anterior. Las siete atenciones terminan en sus historiales correctos; la prueba de sala vacía devuelve `null` y muestra un mensaje en vez de fallar.
