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
