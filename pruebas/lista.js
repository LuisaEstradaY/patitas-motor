const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/ListaEnlazada");

function verificarLista(lista, esperado, descripcion) {
    assert.equal(lista.obtenerTamanio(), esperado.length, `${descripcion}: tamaño`);
    assert.equal(lista.estaVacia(), esperado.length === 0, `${descripcion}: vacía`);
    assert.deepEqual(lista.aArreglo(), esperado, `${descripcion}: orden`);

    if (esperado.length === 0) {
        assert.equal(lista.cabeza, null, `${descripcion}: cabeza`);
        assert.equal(lista.cola, null, `${descripcion}: cola`);
        return;
    }

    assert.deepEqual(lista.cabeza.dato, esperado[0], `${descripcion}: dato de cabeza`);
    assert.deepEqual(
        lista.cola.dato,
        esperado[esperado.length - 1],
        `${descripcion}: dato de cola`
    );
    assert.equal(lista.cola.siguiente, null, `${descripcion}: siguiente de cola`);
}

function agregarYVerificar(lista, dato, esperado, descripcion, metodo) {
    lista[metodo](dato);
    verificarLista(lista, esperado, descripcion);
}

const a = { id: "A" };
const b = { id: "B" };
const c = { id: "C" };

// Seis situaciones de inserción: inicio y final con cero, uno y varios nodos.
{
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, a, [a], "final en lista vacía", "agregarAlFinal");
}
{
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, a, [a], "preparación final con un nodo", "agregarAlFinal");
    agregarYVerificar(lista, b, [a, b], "final con un nodo", "agregarAlFinal");
}
{
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, a, [a], "preparación final múltiple 1", "agregarAlFinal");
    agregarYVerificar(lista, b, [a, b], "preparación final múltiple 2", "agregarAlFinal");
    agregarYVerificar(lista, c, [a, b, c], "final con varios nodos", "agregarAlFinal");
}
{
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, a, [a], "inicio en lista vacía", "agregarAlInicio");
}
{
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, a, [a], "preparación inicio con un nodo", "agregarAlInicio");
    agregarYVerificar(lista, b, [b, a], "inicio con un nodo", "agregarAlInicio");
}
{
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, a, [a], "preparación inicio múltiple 1", "agregarAlInicio");
    agregarYVerificar(lista, b, [b, a], "preparación inicio múltiple 2", "agregarAlInicio");
    agregarYVerificar(lista, c, [c, b, a], "inicio con varios nodos", "agregarAlInicio");
}

// Operaciones de búsqueda, inserción intermedia y eliminación en casos borde.
{
    const lista = new ListaEnlazada();
    assert.equal(lista.eliminar((dato) => dato.id === "A"), null);
    verificarLista(lista, [], "eliminar en lista vacía");
}
{
    const lista = new ListaEnlazada();
    lista.agregarAlFinal(a);
    assert.equal(lista.eliminar((dato) => dato.id === "A"), a);
    verificarLista(lista, [], "eliminar único nodo");
}
{
    const lista = new ListaEnlazada();
    lista.agregarAlFinal(a);
    lista.agregarAlFinal(b);
    lista.agregarAlFinal(c);
    assert.equal(lista.eliminar((dato) => dato.id === "A"), a);
    verificarLista(lista, [b, c], "eliminar cabeza");
}
{
    const lista = new ListaEnlazada();
    lista.agregarAlFinal(a);
    lista.agregarAlFinal(b);
    lista.agregarAlFinal(c);
    assert.equal(lista.eliminar((dato) => dato.id === "C"), c);
    verificarLista(lista, [a, b], "eliminar cola");
}
{
    const lista = new ListaEnlazada();
    lista.agregarAlFinal(a);
    lista.agregarAlFinal(b);
    assert.equal(lista.eliminar((dato) => dato.id === "no existe"), null);
    verificarLista(lista, [a, b], "eliminar dato inexistente");
}
{
    const lista = new ListaEnlazada();
    lista.agregarAlFinal(a);
    lista.agregarAlFinal(b);
    assert.equal(
        lista.insertarDespuesDe((dato) => dato.id === "B", c),
        true
    );
    verificarLista(lista, [a, b, c], "insertar después de la cola");
}

{
    const lista = new ListaEnlazada();
    lista.agregarAlFinal(a);
    lista.agregarAlFinal(b);
    assert.equal(lista.buscar((dato) => dato.id === "B"), b);
    assert.equal(lista.buscar((dato) => dato.id === "inexistente"), null);
    let cantidadRecorrida = 0;
    lista.recorrer(() => {
        cantidadRecorrida++;
    });
    assert.equal(cantidadRecorrida, 2);
}

console.log("Pruebas de ListaEnlazada: todas pasaron.");
