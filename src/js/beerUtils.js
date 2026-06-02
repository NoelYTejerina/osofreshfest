// ============================================
// beerUtils.js — Funciones puras relacionadas
// con cervezas, ordenación, estadísticas y rating
// ============================================

// -----------------------------
// Estilos
// -----------------------------

export function parseBeerStyle(beerName) {
    if (!beerName || typeof beerName !== "string") return "";

    const parts = beerName.split(" - ").map(p => p.trim());

    // El estilo SIEMPRE está en la segunda parte
    return parts[1] ? parts[1].toLowerCase() : "";
}


// -----------------------------
// Filtros
// -----------------------------

/**
 * Filtra una lista de cervezas por estilo.
 * Versión pura (no depende del DOM).
 */
export function filtrarCervezasPorEstilo(lista, estilo) {
    if (!Array.isArray(lista)) return [];
    if (!estilo) return lista;

    const estiloLower = estilo.toLowerCase();

    return lista.filter(beer =>
        (beer.estilo || "").toLowerCase().includes(estiloLower)
    );
}



// -----------------------------
// Ordenación
// -----------------------------

/**
 * Ordena una lista de fábricas por nombre alfabético.
 * Versión pura extraída de loadBreweries().
 */
export function ordenarBreweriesPorNombre(lista) {
    if (!Array.isArray(lista)) return [];
    return [...lista].sort((a, b) =>
        (a.nombre || "").localeCompare(b.nombre || "")
    );
}



// -----------------------------
// Estadísticas
// -----------------------------

/**
 * Cuenta el total de cervezas en todas las fábricas.
 */
export function contarCervezasTotales(breweries) {
    if (!Array.isArray(breweries)) return 0;

    return breweries.reduce(
        (sum, brewery) => sum + (brewery.cervezas?.length || 0),
        0
    );
}

/**
 * Cuenta cuántas cervezas están marcadas como probadas.
 * Recibe una función getter para simular localStorage en tests.
 */
export function contarCervezasProbadas(breweries, getValue) {
    if (!Array.isArray(breweries)) return 0;
    if (typeof getValue !== "function") return 0;

    let count = 0;

    breweries.forEach(brewery => {
        brewery.cervezas?.forEach(beer => {
            const id = `${brewery.id}-${beer.id}`;
            if (getValue(`check-${id}`, false)) {
                count++;
            }
        });
    });

    return count;
}



// -----------------------------
// Rating
// -----------------------------

/**
 * Calcula el nuevo rating del usuario según la estrella pulsada.
 * Versión pura de la lógica de setUserRating().
 */
export function calcularNuevoRating(ratingActual, ratingClick) {
    // Si el usuario hace clic en la misma estrella, se resetea a 0
    if (ratingActual === ratingClick) return 0;

    // Si hace clic en otra estrella, se asigna esa
    return ratingClick;
}
