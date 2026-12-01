const Pila = require("../estructuras/Pila");

class Editor {
    constructor(registroClinico) {
        if (
            registroClinico === null ||
            typeof registroClinico?.registrarAtencion !== "function" ||
            typeof registroClinico?.obtenerHistorial !== "function"
        ) {
            throw new TypeError("registroClinico debe ser una instancia compatible con RegistroClinico");
        }

        this.registroClinico = registroClinico;
        this.deshacerPila = new Pila();
        this.rehacerPila = new Pila();
    }

    agregar(mascota, atencion) {
        const historial = this.registroClinico.registrarAtencion(mascota, atencion);
        this.deshacerPila.apilar({ tipo: "agregar", mascota, atencion });
        this.vaciarPila(this.rehacerPila);
        return historial;
    }

    eliminar(mascota, condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("condicion debe ser una función");
        }

        const historial = this.registroClinico.obtenerHistorial(mascota);
        if (historial === null) {
            return null;
        }

        let anterior = null;
        let actual = historial.cabeza;
        while (actual !== null && !condicion(actual.dato)) {
            anterior = actual;
            actual = actual.siguiente;
        }
        if (actual === null) {
            return null;
        }

        const atencion = historial.eliminar((dato) => dato === actual.dato);
        if (atencion === null) {
            return null;
        }

        this.deshacerPila.apilar({
            tipo: "eliminar",
            mascota,
            atencion,
            anterior: anterior === null ? null : anterior.dato,
            eraCabeza: anterior === null,
        });
        this.vaciarPila(this.rehacerPila);
        return atencion;
    }

    deshacer() {
        const accion = this.deshacerPila.desapilar();
        if (accion === null) {
            return false;
        }

        if (accion.tipo === "agregar") {
            const historial = this.registroClinico.obtenerHistorial(accion.mascota);
            const eliminada =
                historial?.eliminar((dato) => dato === accion.atencion) ?? null;
            if (eliminada === null) {
                throw new Error("No se pudo revertir la atención agregada");
            }
            if (historial.estaVacia()) {
                this.registroClinico.eliminarHistorialVacio(accion.mascota);
            }
        } else {
            this.restaurarEliminada(accion);
        }

        this.rehacerPila.apilar(accion);
        return true;
    }

    rehacer() {
        const accion = this.rehacerPila.desapilar();
        if (accion === null) {
            return false;
        }

        if (accion.tipo === "agregar") {
            this.registroClinico.registrarAtencion(accion.mascota, accion.atencion);
        } else {
            const historial = this.registroClinico.obtenerHistorial(accion.mascota);
            const eliminada =
                historial?.eliminar((dato) => dato === accion.atencion) ?? null;
            if (eliminada === null) {
                throw new Error("No se pudo rehacer la eliminación de la atención");
            }
        }

        this.deshacerPila.apilar(accion);
        return true;
    }

    restaurarEliminada(accion) {
        let historial = this.registroClinico.obtenerHistorial(accion.mascota);
        if (historial === null) {
            historial = this.registroClinico.registrarAtencion(
                accion.mascota,
                accion.atencion
            );
            return;
        }

        if (accion.eraCabeza) {
            historial.agregarAlInicio(accion.atencion);
            return;
        }

        const insertada = historial.insertarDespuesDe(
            (dato) => dato === accion.anterior,
            accion.atencion
        );
        if (!insertada) {
            throw new Error("No se pudo restaurar la posición original de la atención");
        }
    }

    vaciarPila(pila) {
        while (!pila.estaVacia()) {
            pila.desapilar();
        }
    }
}

module.exports = Editor;
