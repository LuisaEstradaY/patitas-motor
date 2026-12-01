const Nodo = require("../src/Nodo");

const atencionVacunacion = {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000,
};
const atencionControl = {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000,
};
const atencionDental = {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000,
};

const primero = new Nodo(atencionVacunacion);
const segundo = new Nodo(atencionControl);
const tercero = new Nodo(atencionDental);

primero.siguiente = segundo;
segundo.siguiente = tercero;
const cabeza = primero;

const formatearCosto = (costo) =>
    `$${new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 }).format(costo)}`;

console.log("Historial de Lola:");
let actual = cabeza;
let costoTotal = 0;
while (actual !== null) {
    const atencion = actual.dato;
    console.log(
        `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatearCosto(atencion.costo)}`
    );
    costoTotal += atencion.costo;
    actual = actual.siguiente;
}
console.log(`Costo total: ${formatearCosto(costoTotal)}`);

primero.siguiente = null;
console.log("\nRecorrido después de perder el enlace del primer nodo:");
actual = cabeza;
while (actual !== null) {
    console.log(`${actual.dato.fecha} | ${actual.dato.motivo}`);
    actual = actual.siguiente;
}
