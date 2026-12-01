const Editor = require("./dominio/Editor");
const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");

const DURACION_ATENCION = 20;
const llegadas = [
    {
        minuto: 0,
        turno: {
            mascota: "Toby",
            tutor: "Tutor de Toby",
            horaLlegada: "08:00",
            motivo: "Control de vacunas",
            tipo: "General",
        },
    },
    {
        minuto: 5,
        turno: {
            mascota: "Max",
            tutor: "Tutor de Max",
            horaLlegada: "08:05",
            motivo: "Revisión de piel",
            tipo: "General",
        },
    },
    {
        minuto: 10,
        turno: {
            mascota: "Luna",
            tutor: "Tutor de Luna",
            horaLlegada: "08:10",
            motivo: "Intoxicación",
            tipo: "Urgencia",
        },
    },
    {
        minuto: 20,
        turno: {
            mascota: "Simón",
            tutor: "Tutor de Simón",
            horaLlegada: "08:20",
            motivo: "Corte de uñas",
            tipo: "General",
        },
    },
    {
        minuto: 25,
        turno: {
            mascota: "Kira",
            tutor: "Tutor de Kira",
            horaLlegada: "08:25",
            motivo: "Herida en pata",
            tipo: "Urgencia",
        },
    },
    {
        minuto: 40,
        turno: {
            mascota: "Nala",
            tutor: "Tutor de Nala",
            horaLlegada: "08:40",
            motivo: "Desparasitación",
            tipo: "General",
        },
    },
    {
        minuto: 60,
        turno: {
            mascota: "Rocky",
            tutor: "Tutor de Rocky",
            horaLlegada: "09:00",
            motivo: "Dificultad para respirar",
            tipo: "Urgencia",
        },
    },
];

function formatearHora(minutoDesdeLasOcho) {
    const minutosDelDia = 8 * 60 + minutoDesdeLasOcho;
    const horas = Math.floor(minutosDelDia / 60);
    const minutos = minutosDelDia % 60;
    return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

function simularManana({ mostrar = true } = {}) {
    const recepcion = new Recepcion();
    const registro = new RegistroClinico();
    const editor = new Editor(registro);
    const minutosLlegada = new Map(
        llegadas.map(({ minuto, turno }) => [turno.mascota, minuto])
    );
    const atenciones = [];
    let indiceLlegada = 0;
    let minutoActual = 0;
    let atencionEnCurso = null;
    let errorCorregido = false;

    while (indiceLlegada < llegadas.length || atencionEnCurso !== null) {
        const siguienteLlegada = llegadas[indiceLlegada]?.minuto ?? Infinity;
        const finAtencion = atencionEnCurso?.fin ?? Infinity;
        minutoActual = Math.min(siguienteLlegada, finAtencion);

        while (
            indiceLlegada < llegadas.length &&
            llegadas[indiceLlegada].minuto === minutoActual
        ) {
            recepcion.registrarLlegada(llegadas[indiceLlegada].turno);
            indiceLlegada++;
        }

        if (atencionEnCurso !== null && atencionEnCurso.fin === minutoActual) {
            const { turno, inicio } = atencionEnCurso;
            atenciones.push({
                ...turno,
                minutoInicio: inicio,
                minutosEspera: inicio - minutosLlegada.get(turno.mascota),
            });

            const atencionClinica = {
                fecha: turno.horaLlegada,
                motivo: turno.motivo,
                veterinario: "Equipo Patitas",
                costo: 0,
            };
            if (!errorCorregido) {
                editor.agregar("Mascota equivocada", atencionClinica);
                if (mostrar) {
                    console.log(
                        "\nCorrección: se registró por error una atención en 'Mascota equivocada'; se deshace."
                    );
                }
                editor.deshacer();
                editor.agregar(turno.mascota, atencionClinica);
                errorCorregido = true;
            } else {
                editor.agregar(turno.mascota, atencionClinica);
            }
            atencionEnCurso = null;
        }

        if (atencionEnCurso === null) {
            const turno = recepcion.llamarSiguiente();
            if (turno !== null) {
                atencionEnCurso = {
                    turno,
                    inicio: minutoActual,
                    fin: minutoActual + DURACION_ATENCION,
                };
            }
        }
    }

    const turnoVacio = recepcion.llamarSiguiente();
    if (mostrar) {
        console.log("\nReporte de atención:");
        for (const atencion of atenciones) {
            console.log(
                `${atencion.mascota} (${atencion.tipo}) | llegó ${atencion.horaLlegada} | atención ${formatearHora(atencion.minutoInicio)} | espera ${atencion.minutosEspera} min`
            );
        }

        for (const tipo of ["Urgencia", "General"]) {
            const grupo = atenciones.filter((atencion) => atencion.tipo === tipo);
            const promedio =
                grupo.reduce((total, atencion) => total + atencion.minutosEspera, 0) /
                grupo.length;
            console.log(`Espera promedio ${tipo.toLowerCase()}: ${promedio.toFixed(2)} min`);
        }

        console.log("\nHistoriales finales:");
        for (const mascota of registro.obtenerMascotas()) {
            const historial = registro.obtenerHistorial(mascota);
            console.log(
                `${mascota}: ${historial.aArreglo().map((atencion) => atencion.motivo).join("; ")}`
            );
        }

        console.log(
            turnoVacio === null
                ? "\nSala vacía: no hay turnos pendientes."
                : `\nSiguiente turno: ${turnoVacio.mascota}`
        );
    }

    return { atenciones, registro, recepcion, editor };
}

if (require.main === module) {
    simularManana();
}

module.exports = simularManana;
