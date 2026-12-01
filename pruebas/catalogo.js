const assert = require("node:assert/strict");
const {
    catalogo,
    catalogoOriginal,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
} = require("../src/dominio/catalogo");

assert.equal(contarServicios(catalogoOriginal), 9);
assert.equal(profundidad(catalogoOriginal), 3);
assert.equal(contarServicios(catalogo), 10);
assert.equal(profundidad(catalogo), 4);

assert.deepEqual(buscarServicio(catalogo, "Consulta general"), {
    nombre: "Consulta general",
    precio: 60000,
});
assert.equal(buscarServicio(catalogo, "Evaluación ocular").precio, 75000);
assert.equal(buscarServicio(catalogo, "Peluquería"), null);
assert.deepEqual(rutaDeServicio(catalogo, "Gata"), [
    "Patitas",
    "Cirugías",
    "Esterilización",
    "Gata",
]);
assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);

const cirugias = catalogo.subcategorias.find(
    (categoria) => categoria.nombre === "Cirugías"
);
assert.equal(precioPaquete(cirugias), 702000);
assert.deepEqual(
    serviciosEnRango(catalogoOriginal, 80000, 150000).map(
        (servicio) => servicio.nombre
    ),
    [
        "Consulta a domicilio",
        "Dermatología",
        "Cardiología",
        "Con anestesia",
        "Triple felina",
    ]
);
assert.equal(contarServicios({ nombre: "Vacía", servicios: [], subcategorias: [] }), 0);
assert.equal(profundidad(null), 0);
assert.equal(buscarServicio(null, "Gata"), null);

const lineas = [];
const logOriginal = console.log;
try {
    console.log = (linea) => lineas.push(linea);
    listarCatalogo(catalogo);
} finally {
    console.log = logOriginal;
}
assert.equal(lineas[0], "Patitas");
assert.ok(lineas.includes("  Consultas"));
assert.ok(lineas.includes("      Oftalmología"));
assert.ok(lineas.includes("        - Evaluación ocular: $75.000"));

let llamadas = 0;
const servicioTemprano = buscarServicio(
    {
        nombre: "Raíz",
        servicios: [{ nombre: "Primero", precio: 1 }],
        subcategorias: [
            {
                nombre: "No debe visitarse",
                get servicios() {
                    llamadas++;
                    return [{ nombre: "Otro", precio: 2 }];
                },
                subcategorias: [],
            },
        ],
    },
    "Primero"
);
assert.equal(servicioTemprano.nombre, "Primero");
assert.equal(llamadas, 0);

console.log("Pruebas de catálogo recursivo: todas pasaron.");
