const assert = require("node:assert/strict");
const Cola = require("../src/Cola");

const cola = new Cola();
assert.equal(cola.estaVacia(), true);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.verFrente(), null);
assert.equal(cola.desencolar(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);

const turnos = [
    { mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Vacuna" },
    { mascota: "Toby", tutor: "Luis", horaLlegada: "08:05", motivo: "Control" },
    { mascota: "Mía", tutor: "Eva", horaLlegada: "08:10", motivo: "Consulta" },
    { mascota: "Max", tutor: "Sol", horaLlegada: "08:15", motivo: "Piel" },
    { mascota: "Kira", tutor: "Paz", horaLlegada: "08:20", motivo: "Herida" },
];

for (const turno of turnos) {
    cola.encolar(turno);
}
assert.equal(cola.tamanio(), 5);
assert.equal(cola.verFrente(), turnos[0]);
for (const turno of turnos) {
    assert.equal(cola.desencolar(), turno);
}
assert.equal(cola.tamanio(), 0);
assert.equal(cola.estaVacia(), true);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.desencolar(), null);

console.log("FIFO con cinco turnos y casos vacíos: todas las pruebas pasaron.");

const CANTIDAD = 100000;
console.time("Cola enlazada: 100.000 encolar y desencolar");
const colaMedicion = new Cola();
for (let i = 0; i < CANTIDAD; i++) {
    colaMedicion.encolar({
        mascota: `Mascota ${i}`,
        tutor: "Tutor",
        horaLlegada: "08:00",
        motivo: "Consulta",
    });
}
while (!colaMedicion.estaVacia()) {
    colaMedicion.desencolar();
}
console.timeEnd("Cola enlazada: 100.000 encolar y desencolar");

console.time("Arreglo push/shift: 100.000 encolar y desencolar");
const arreglo = [];
for (let i = 0; i < CANTIDAD; i++) {
    arreglo.push({
        mascota: `Mascota ${i}`,
        tutor: "Tutor",
        horaLlegada: "08:00",
        motivo: "Consulta",
    });
}
while (arreglo.length > 0) {
    arreglo.shift();
}
console.timeEnd("Arreglo push/shift: 100.000 encolar y desencolar");
