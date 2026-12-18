const assert = require("node:assert/strict");
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const {
    catalogo,
    contarServicios,
    buscarServicio,
    precioPaquete,
} = require("../src/dominio/catalogo");

let fallas = 0;

function probar(nombre, prueba) {
    try {
        prueba();
        console.log(`OK - ${nombre}`);
    } catch (error) {
        fallas++;
        console.error(`FALLA - ${nombre}: ${error.message}`);
    }
}

probar("Nodo enlaza el siguiente y contempla el caso final", () => {
    const primero = new Nodo("A");
    const segundo = new Nodo("B");
    assert.equal(primero.siguiente, null);
    primero.siguiente = segundo;
    assert.equal(primero.siguiente.dato, "B");
});

probar("Lista enlazada recorre y maneja la lista vacía", () => {
    const lista = new ListaEnlazada();
    assert.equal(lista.buscar(() => true), null);
    assert.equal(lista.eliminar(() => true), null);
    lista.agregarAlFinal("A");
    lista.agregarAlFinal("B");
    assert.deepEqual(lista.aArreglo(), ["A", "B"]);
    assert.equal(lista.eliminar((dato) => dato === "A"), "A");
    assert.deepEqual(lista.aArreglo(), ["B"]);
});

probar("Cola mantiene FIFO y devuelve null si está vacía", () => {
    const cola = new Cola();
    assert.equal(cola.desencolar(), null);
    cola.encolar("primero");
    cola.encolar("segundo");
    assert.equal(cola.verFrente(), "primero");
    assert.equal(cola.desencolar(), "primero");
    assert.equal(cola.desencolar(), "segundo");
    assert.equal(cola.frente, null);
    assert.equal(cola.final, null);
});

probar("Pila mantiene LIFO y devuelve null si está vacía", () => {
    const pila = new Pila();
    assert.equal(pila.desapilar(), null);
    pila.apilar("primero");
    pila.apilar("segundo");
    assert.equal(pila.verTope(), "segundo");
    assert.equal(pila.desapilar(), "segundo");
    assert.equal(pila.desapilar(), "primero");
});

probar("Registro clínico crea historiales y contempla mascotas desconocidas", () => {
    const registro = new RegistroClinico();
    assert.equal(registro.obtenerHistorial("Lola"), null);
    registro.registrarAtencion("Lola", { motivo: "Control", costo: 100 });
    assert.equal(registro.obtenerHistorial("Lola").obtenerTamanio(), 1);
});

probar("Recepción prioriza urgencias y tolera sala vacía", () => {
    const recepcion = new Recepcion();
    assert.equal(recepcion.llamarSiguiente(), null);
    recepcion.registrarLlegada({ mascota: "General", tipo: "General" });
    recepcion.registrarLlegada({ mascota: "Urgencia", tipo: "Urgencia" });
    assert.equal(recepcion.llamarSiguiente().mascota, "Urgencia");
    assert.equal(recepcion.llamarSiguiente().mascota, "General");
});

probar("Editor deshace, rehace y tolera pilas vacías", () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);
    assert.equal(editor.deshacer(), false);
    assert.equal(editor.rehacer(), false);
    const atencion = { motivo: "Vacunación" };
    editor.agregar("Lola", atencion);
    assert.equal(editor.deshacer(), true);
    assert.equal(registro.obtenerHistorial("Lola"), null);
    assert.equal(editor.rehacer(), true);
    assert.equal(registro.obtenerHistorial("Lola").cabeza.dato, atencion);
});

probar("Catálogo busca y calcula paquetes; las categorías vacías son válidas", () => {
    const cirugias = catalogo.subcategorias.find(
        (categoria) => categoria.nombre === "Cirugías"
    );
    assert.equal(contarServicios({ servicios: [], subcategorias: [] }), 0);
    assert.equal(buscarServicio(catalogo, "Peluquería"), null);
    assert.equal(
        precioPaquete(cirugias),
        702000
    );
});

probar("Recursión lista, cuenta y suma sobre nodos", () => {
    const lista = new ListaEnlazada();
    lista.agregarAlFinal({ motivo: "A", costo: 10 });
    lista.agregarAlFinal({ motivo: "B", costo: 20 });
    assert.equal(lista.tamanioRecursivo(), 2);
    assert.equal(lista.costoTotalRecursivo(), 30);
    assert.equal(lista.buscarRecursivo((dato) => dato.motivo === "B").costo, 20);
});

if (fallas > 0) {
    console.error(`FALLA - ${fallas} prueba(s) no pasaron.`);
    process.exitCode = 1;
} else {
    console.log("OK - todas las pruebas de Patitas v1.0 pasaron.");
}
