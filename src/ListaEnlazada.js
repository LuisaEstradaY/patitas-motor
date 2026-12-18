const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }

        this.tamanio++;
        return nuevo;
    }

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.cabeza;
        this.cabeza = nuevo;

        if (this.cola === null) {
            this.cola = nuevo;
        }

        this.tamanio++;
        return nuevo;
    }

    recorrer(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("callback debe ser una función");
        }

        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const datos = [];
        this.recorrer((dato) => datos.push(dato));
        return datos;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    tamanioRecursivo() {
        const contar = (nodo) =>
            nodo === null ? 0 : 1 + contar(nodo.siguiente);
        return contar(this.cabeza);
    }

    costoTotal() {
        let total = 0;
        this.recorrer((dato) => {
            if (Number.isFinite(dato?.costo)) {
                total += dato.costo;
            }
        });
        return total;
    }

    costoTotalRecursivo() {
        const sumar = (nodo) => {
            if (nodo === null) {
                return 0;
            }
            const costo = Number.isFinite(nodo.dato?.costo) ? nodo.dato.costo : 0;
            return costo + sumar(nodo.siguiente);
        };
        return sumar(this.cabeza);
    }

    buscar(condicion) {
        this.validarCondicion(condicion);

        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }

    buscarRecursivo(condicion) {
        this.validarCondicion(condicion);
        const buscarDesde = (nodo) => {
            if (nodo === null) {
                return null;
            }
            if (condicion(nodo.dato)) {
                return nodo.dato;
            }
            return buscarDesde(nodo.siguiente);
        };
        return buscarDesde(this.cabeza);
    }

    insertarDespuesDe(condicion, dato) {
        this.validarCondicion(condicion);

        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;
                if (this.cola === actual) {
                    this.cola = nuevo;
                }
                this.tamanio++;
                return true;
            }
            actual = actual.siguiente;
        }
        return false;
    }

    eliminar(condicion) {
        this.validarCondicion(condicion);

        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }

                if (actual === this.cola) {
                    this.cola = anterior;
                }
                if (this.cabeza === null) {
                    this.cola = null;
                }

                actual.siguiente = null;
                this.tamanio--;
                return actual.dato;
            }

            anterior = actual;
            actual = actual.siguiente;
        }
        return null;
    }

    imprimirAlReves() {
        const imprimirDesde = (nodo) => {
            if (nodo === null) {
                return;
            }
            imprimirDesde(nodo.siguiente);
            console.log(nodo.dato);
        };
        imprimirDesde(this.cabeza);
    }

    validarCondicion(condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("condicion debe ser una función");
        }
    }
}

module.exports = ListaEnlazada;
