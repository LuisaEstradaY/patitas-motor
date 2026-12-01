const assert = require("node:assert/strict");
const Recepcion = require("../src/Recepcion");

const recepcion = new Recepcion();
const turnos = [
    { mascota: "Lola", tipo: "General" },
    { mascota: "Toby", tipo: "General" },
    { mascota: "Mía", tipo: "Urgencia" },
    { mascota: "Max", tipo: "Urgencia" },
    { mascota: "Kira", tipo: "General" },
];

for (const turno of turnos) {
    recepcion.registrarLlegada(turno);
}

assert.deepEqual(
    Array.from({ length: 5 }, () => recepcion.llamarSiguiente().mascota),
    ["Mía", "Max", "Lola", "Toby", "Kira"]
);
assert.equal(recepcion.llamarSiguiente(), null);

console.log("Prioridad FIFO de recepción: todas las pruebas pasaron.");
