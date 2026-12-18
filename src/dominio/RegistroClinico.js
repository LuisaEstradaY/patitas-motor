const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {
        if (typeof mascota !== "string" || mascota.trim() === "") {
            throw new TypeError("mascota debe ser un nombre no vacío");
        }
        if (atencion === null || typeof atencion !== "object" || Array.isArray(atencion)) {
            throw new TypeError("atencion debe ser un objeto");
        }

        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }
        const historial = this.historiales.get(mascota);
        historial.agregarAlFinal(atencion);
        return historial;
    }

    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) ?? null;
    }

    eliminarHistorialVacio(mascota) {
        const historial = this.obtenerHistorial(mascota);
        if (historial === null || !historial.estaVacia()) {
            return false;
        }
        return this.historiales.delete(mascota);
    }

    obtenerMascotas() {
        return Array.from(this.historiales.keys());
    }
}

module.exports = RegistroClinico;
