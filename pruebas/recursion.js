const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const RegistroClinico = require("../src/dominio/RegistroClinico");

const datosPorMascota = new Map([
    [
        "Lola",
        [
            { fecha: "02/02", motivo: "Vacunación", costo: 85000 },
            { fecha: "15/03", motivo: "Control", costo: 40000 },
            { fecha: "20/05", motivo: "Limpieza", costo: 150000 },
        ],
    ],
    [
        "Toby",
        [
            { fecha: "10/01", motivo: "Consulta", costo: 60000 },
            { fecha: "12/01", motivo: "Radiografía", costo: 120000 },
            { fecha: "05/04", motivo: "Vacunación", costo: 85000 },
        ],
    ],
    [
        "Mía",
        [
            { fecha: "18/02", motivo: "Esterilización", costo: 280000 },
            { fecha: "25/02", motivo: "Control", costo: 0 },
        ],
    ],
]);

const registro = new RegistroClinico();
for (const [mascota, atenciones] of datosPorMascota) {
    for (const atencion of atenciones) {
        registro.registrarAtencion(mascota, atencion);
    }

    const historial = registro.obtenerHistorial(mascota);
    assert.equal(historial.tamanioRecursivo(), historial.obtenerTamanio());
    assert.equal(historial.costoTotalRecursivo(), historial.costoTotal());
    assert.equal(
        historial.buscarRecursivo((atencion) => atencion.motivo === "Vacunación"),
        historial.buscar((atencion) => atencion.motivo === "Vacunación")
    );
}

const ordenInverso = [];
const imprimirOriginal = console.log;
try {
    console.log = (dato) => ordenInverso.push(dato.motivo);
    registro.obtenerHistorial("Lola").imprimirAlReves();
} finally {
    console.log = imprimirOriginal;
}
assert.deepEqual(ordenInverso, ["Limpieza", "Control", "Vacunación"]);

const vacia = new ListaEnlazada();
assert.equal(vacia.tamanioRecursivo(), 0);
assert.equal(vacia.costoTotalRecursivo(), 0);
assert.equal(vacia.buscarRecursivo(() => true), null);

const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
    grande.agregarAlFinal({ costo: 1 });
}
assert.throws(() => grande.tamanioRecursivo(), RangeError);
console.log("Pruebas recursivas: equivalencias pasaron; 100.000 nodos causan RangeError esperado.");
