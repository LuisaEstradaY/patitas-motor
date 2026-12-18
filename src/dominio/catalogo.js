const catalogoOriginal = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 },
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 },
                    ],
                    subcategorias: [],
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [{ nombre: "Con anestesia", precio: 150000 }],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 },
            ],
            subcategorias: [],
        },
    ],
};

const catalogo = JSON.parse(JSON.stringify(catalogoOriginal));
catalogo.subcategorias[0].subcategorias[0].subcategorias.push({
    nombre: "Oftalmología",
    servicios: [{ nombre: "Evaluación ocular", precio: 75000 }],
    subcategorias: [],
});

function contarServicios(categoria) {
    if (categoria === null || typeof categoria !== "object") {
        return 0;
    }

    let total = Array.isArray(categoria.servicios) ? categoria.servicios.length : 0;
    for (const subcategoria of categoria.subcategorias ?? []) {
        total += contarServicios(subcategoria);
    }
    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    if (categoria === null || typeof categoria !== "object") {
        return;
    }
    if (!Number.isInteger(nivel) || nivel < 0) {
        throw new RangeError("nivel debe ser un entero no negativo");
    }

    const sangria = " ".repeat(nivel * 2);
    console.log(`${sangria}${categoria.nombre}`);
    for (const servicio of categoria.servicios ?? []) {
        console.log(
            `${" ".repeat((nivel + 1) * 2)}- ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`
        );
    }
    for (const subcategoria of categoria.subcategorias ?? []) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    if (categoria === null || typeof categoria !== "object") {
        return 0;
    }

    let profundidadMaxima = 0;
    for (const subcategoria of categoria.subcategorias ?? []) {
        profundidadMaxima = Math.max(profundidadMaxima, profundidad(subcategoria));
    }
    return 1 + profundidadMaxima;
}

function buscarServicio(categoria, nombre) {
    if (categoria === null || typeof categoria !== "object") {
        return null;
    }

    for (const servicio of categoria.servicios ?? []) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }
    for (const subcategoria of categoria.subcategorias ?? []) {
        const encontrado = buscarServicio(subcategoria, nombre);
        if (encontrado !== null) {
            return encontrado;
        }
    }
    return null;
}

function rutaDeServicio(categoria, nombre) {
    if (categoria === null || typeof categoria !== "object") {
        return null;
    }

    for (const servicio of categoria.servicios ?? []) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }
    for (const subcategoria of categoria.subcategorias ?? []) {
        const ruta = rutaDeServicio(subcategoria, nombre);
        if (ruta !== null) {
            return [categoria.nombre, ...ruta];
        }
    }
    return null;
}

function sumarServicios(categoria) {
    if (categoria === null || typeof categoria !== "object") {
        return 0;
    }

    let total = 0;
    for (const servicio of categoria.servicios ?? []) {
        total += servicio.precio;
    }
    for (const subcategoria of categoria.subcategorias ?? []) {
        total += sumarServicios(subcategoria);
    }
    return total;
}

function precioPaquete(categoria) {
    return sumarServicios(categoria) * 0.9;
}

function serviciosEnRango(categoria, min, max) {
    if (categoria === null || typeof categoria !== "object") {
        return [];
    }

    const resultado = [];
    for (const servicio of categoria.servicios ?? []) {
        if (servicio.precio >= min && servicio.precio <= max) {
            resultado.push(servicio);
        }
    }
    for (const subcategoria of categoria.subcategorias ?? []) {
        resultado.push(...serviciosEnRango(subcategoria, min, max));
    }
    return resultado;
}

module.exports = {
    catalogo,
    catalogoOriginal,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
};
