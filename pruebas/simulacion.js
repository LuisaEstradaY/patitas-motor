const assert = require("node:assert/strict");
const simularManana = require("../src/simulacion");

const resultado = simularManana();
assert.deepEqual(
    resultado.atenciones.map((atencion) => atencion.mascota),
    ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"]
);
assert.deepEqual(
    resultado.atenciones.map((atencion) => atencion.minutoInicio),
    [0, 20, 40, 60, 80, 100, 120]
);
assert.equal(resultado.registro.obtenerHistorial("Mascota equivocada"), null);
for (const atencion of resultado.atenciones) {
    assert.equal(
        resultado.registro.obtenerHistorial(atencion.mascota).obtenerTamanio(),
        1
    );
}
assert.equal(resultado.recepcion.llamarSiguiente(), null);

console.log("Simulación integrada: todas las pruebas pasaron.");
