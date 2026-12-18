const Cola = require("../estructuras/Cola");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno === null || typeof turno !== "object") {
            throw new TypeError("turno debe ser un objeto");
        }
        if (typeof turno.tipo !== "string") {
            throw new TypeError("turno.tipo debe ser 'Urgencia' o 'General'");
        }

        const tipo = turno.tipo.toLocaleLowerCase("es");
        if (tipo === "urgencia") {
            this.urgencias.encolar(turno);
        } else if (tipo === "general") {
            this.generales.encolar(turno);
        } else {
            throw new RangeError("turno.tipo debe ser 'Urgencia' o 'General'");
        }
    }

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }
        return this.generales.desencolar();
    }
}

module.exports = Recepcion;
