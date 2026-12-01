const Editor = require("./src/dominio/Editor");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const simularManana = require("./src/simulacion");
const {
    catalogo,
    listarCatalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
} = require("./src/dominio/catalogo");

function formatearHora(minutoDesdeLasOcho) {
    const minutosDelDia = 8 * 60 + minutoDesdeLasOcho;
    const horas = Math.floor(minutosDelDia / 60);
    const minutos = minutosDelDia % 60;
    return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

console.log("1. Catálogo de servicios");
listarCatalogo(catalogo);

console.log("\n2. Simulación de recepción y urgencias");
const resultado = simularManana({ mostrar: false });
for (const atencion of resultado.atenciones) {
    console.log(
        `${atencion.mascota} (${atencion.tipo}) | llegada ${atencion.horaLlegada} | atención ${formatearHora(atencion.minutoInicio)} | espera ${atencion.minutosEspera} min`
    );
}

console.log("\n3. Corrección con deshacer y rehacer");
const registroDemo = new RegistroClinico();
const editor = new Editor(registroDemo);
const atencionCorrecta = {
    fecha: "sábado",
    motivo: "Consulta registrada correctamente",
    veterinario: "Equipo Patitas",
    costo: 0,
};
editor.agregar("Mascota equivocada", {
    ...atencionCorrecta,
    motivo: "Registro inicial equivocado",
});
editor.deshacer();
editor.agregar("Lola", atencionCorrecta);
editor.deshacer();
editor.rehacer();
console.log(
    `Historial equivocado: ${registroDemo.obtenerHistorial("Mascota equivocada") ?? "vacío"}`
);
console.log(
    `Historial de Lola: ${registroDemo.obtenerHistorial("Lola").cabeza.dato.motivo}`
);

console.log("\n4. Historiales finales de la mañana");
for (const mascota of resultado.registro.obtenerMascotas()) {
    const historial = resultado.registro.obtenerHistorial(mascota);
    console.log(`${mascota}:`);
    historial.recorrer((atencion) => console.log(`  - ${atencion.motivo}`));
}

console.log("\n5. Búsqueda y paquete");
const servicio = buscarServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias.find(
    (categoria) => categoria.nombre === "Cirugías"
);
console.log(`Servicio: ${servicio.nombre} ($${servicio.precio.toLocaleString("es-CO")})`);
console.log(`Ruta: ${rutaDeServicio(catalogo, servicio.nombre).join(" › ")}`);
console.log(`Paquete Cirugías con 10 % de descuento: $${precioPaquete(cirugias).toLocaleString("es-CO")}`);
