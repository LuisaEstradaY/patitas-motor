const assert = require("node:assert/strict");
const Editor = require("../src/Editor");
const RegistroClinico = require("../src/RegistroClinico");

const registro = new RegistroClinico();
const editor = new Editor(registro);
const atencionA = { motivo: "A" };
const atencionB = { motivo: "B" };
const atencionC = { motivo: "C" };

assert.equal(editor.deshacer(), false);
assert.equal(editor.rehacer(), false);

editor.agregar("Lola", atencionA);
editor.agregar("Lola", atencionB);
assert.deepEqual(registro.obtenerHistorial("Lola").aArreglo(), [atencionA, atencionB]);

assert.equal(editor.eliminar("Lola", (atencion) => atencion === atencionA), atencionA);
assert.deepEqual(registro.obtenerHistorial("Lola").aArreglo(), [atencionB]);
assert.equal(editor.deshacer(), true);
assert.deepEqual(registro.obtenerHistorial("Lola").aArreglo(), [atencionA, atencionB]);
assert.equal(editor.deshacer(), true);
assert.deepEqual(registro.obtenerHistorial("Lola").aArreglo(), [atencionA]);
assert.equal(editor.rehacer(), true);
assert.deepEqual(registro.obtenerHistorial("Lola").aArreglo(), [atencionA, atencionB]);

editor.agregar("Lola", atencionC);
assert.deepEqual(registro.obtenerHistorial("Lola").aArreglo(), [
    atencionA,
    atencionB,
    atencionC,
]);
assert.equal(editor.rehacer(), false);
assert.deepEqual(registro.obtenerHistorial("Lola").aArreglo(), [
    atencionA,
    atencionB,
    atencionC,
]);

const atencionD = { motivo: "D" };
editor.agregar("Toby", atencionD);
const atencionE = { motivo: "E" };
editor.agregar("Toby", atencionE);
assert.equal(editor.eliminar("Toby", (atencion) => atencion === atencionD), atencionD);
assert.equal(editor.deshacer(), true);
assert.deepEqual(registro.obtenerHistorial("Toby").aArreglo(), [atencionD, atencionE]);
assert.equal(editor.rehacer(), true);
assert.deepEqual(registro.obtenerHistorial("Toby").aArreglo(), [atencionE]);

console.log("Pruebas de pila de deshacer/rehacer: todas pasaron.");
