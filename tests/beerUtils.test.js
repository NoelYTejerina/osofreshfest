import { describe, it, expect } from "vitest";

// Importamos todas las funciones puras
import {
    parseBeerStyle,
    filtrarCervezasPorEstilo,
    ordenarBreweriesPorNombre,
    contarCervezasTotales,
    contarCervezasProbadas,
    calcularNuevoRating
} from "../src/js/beerUtils.js";


// ============================================
// Tests de parseBeerStyle
// ============================================

describe("parseBeerStyle", () => {

    it("extrae el estilo de una cerveza con formato estándar", () => {
        const result = parseBeerStyle("The IPA - English IPA - 6.0%");
        expect(result).toBe("english ipa");
    });

    it("extrae estilos compuestos correctamente", () => {
        const result = parseBeerStyle("London Black - Nitro Porter - 4.4%");
        expect(result).toBe("nitro porter");
    });

    it("extrae estilos con guiones y barras", () => {
        const result = parseBeerStyle("The Brother Sean (2024) - Stout-Belgian/ Porter - 8.0%");
        expect(result).toBe("stout-belgian/ porter");
    });

    it("devuelve cadena vacía si el formato no tiene estilo", () => {
        const result = parseBeerStyle("Cerveza sin estilo");
        expect(result).toBe("");
    });

    it("devuelve cadena vacía si el valor no es un string válido", () => {
        expect(parseBeerStyle(null)).toBe("");
        expect(parseBeerStyle(123)).toBe("");
        expect(parseBeerStyle({})).toBe("");
        expect(parseBeerStyle([])).toBe("");
    });

});



// ============================================
// Tests de filtrarCervezasPorEstilo
// ============================================

describe("filtrarCervezasPorEstilo", () => {

    const mock = [
        { nombre: "A", estilo: "IPA" },
        { nombre: "B", estilo: "Lager" },
        { nombre: "C", estilo: "IPA Citra" }
    ];

    it("filtra cervezas por estilo", () => {
        const result = filtrarCervezasPorEstilo(mock, "ipa");
        expect(result.length).toBe(2);
    });

    it("devuelve la lista completa si no hay estilo", () => {
        const result = filtrarCervezasPorEstilo(mock, "");
        expect(result.length).toBe(3);
    });

    it("devuelve [] si la lista no es un array", () => {
        expect(filtrarCervezasPorEstilo(null, "ipa")).toEqual([]);
        expect(filtrarCervezasPorEstilo(123, "ipa")).toEqual([]);
    });

    it("no rompe si una cerveza no tiene estilo", () => {
        const mock = [
            { nombre: "A", estilo: "IPA" },
            { nombre: "B" } // sin estilo
        ];
        const result = filtrarCervezasPorEstilo(mock, "ipa");
        expect(result.length).toBe(1);
    });


});


// ============================================
// Tests de ordenarBreweriesPorNombre
// ============================================

describe("ordenarBreweriesPorNombre", () => {

    it("ordena alfabéticamente por nombre", () => {
        const mock = [
            { nombre: "Zeta" },
            { nombre: "Alpha" },
            { nombre: "Mondo" }
        ];

        const result = ordenarBreweriesPorNombre(mock);

        expect(result[0].nombre).toBe("Alpha");
        expect(result[2].nombre).toBe("Zeta");
    });

    it("no rompe si alguna fábrica no tiene nombre", () => {
        const mock = [
            { nombre: "Zeta" },
            { },                 // sin nombre
            { nombre: "Alpha" }
        ];

        const result = ordenarBreweriesPorNombre(mock);

        // El primero debe ser el que no tiene nombre (equivale a "")
        expect(result[0].nombre).toBeUndefined();

        // Luego Alpha
        expect(result[1].nombre).toBe("Alpha");

        // Luego Zeta
        expect(result[2].nombre).toBe("Zeta");
    });



    it("devuelve [] si la lista no es un array", () => {
        expect(ordenarBreweriesPorNombre(null)).toEqual([]);
    });
    

});


// ============================================
// Tests de contarCervezasTotales
// ============================================

describe("contarCervezasTotales", () => {

    it("cuenta el total de cervezas", () => {
        const mock = [
            { cervezas: [{}, {}, {}] },
            { cervezas: [{}] }
        ];

        const result = contarCervezasTotales(mock);
        expect(result).toBe(4);
    });

    it("devuelve 0 si breweries no es un array", () => {
        expect(contarCervezasTotales(null)).toBe(0);
    });

    it("ignora fábricas sin propiedad cervezas", () => {
        const mock = [
            { cervezas: [{}, {}] },
            { } // sin cervezas
        ];
        expect(contarCervezasTotales(mock)).toBe(2);
    });


});


// ============================================
// Tests de contarCervezasProbadas
// ============================================

describe("contarCervezasProbadas", () => {

    it("cuenta las cervezas marcadas como probadas", () => {
        const mock = [
            { id: 1, cervezas: [{ id: 1 }, { id: 2 }] },
            { id: 2, cervezas: [{ id: 1 }] }
        ];

        // Simulamos localStorage
        const fakeGet = (key, def) => key === "check-1-2" ? true : def;

        const result = contarCervezasProbadas(mock, fakeGet);
        expect(result).toBe(1);
    });

    it("devuelve 0 si breweries no es un array", () => {
        expect(contarCervezasProbadas(null, () => true)).toBe(0);
    });

    it("devuelve 0 si getValue no es una función", () => {
        expect(contarCervezasProbadas([], null)).toBe(0);
    });

    it("ignora fábricas sin cervezas", () => {
        const mock = [
            { id: 1, cervezas: [{ id: 1 }] },
            { id: 2 } // sin cervezas
        ];
        const fakeGet = () => true;
        expect(contarCervezasProbadas(mock, fakeGet)).toBe(1);
    });

});


// ============================================
// Tests de calcularNuevoRating
// ============================================

describe("calcularNuevoRating", () => {

    it("resetea el rating si se hace clic en la misma estrella", () => {
        expect(calcularNuevoRating(3, 3)).toBe(0);
    });

    it("asigna un nuevo rating si se hace clic en otra estrella", () => {
        expect(calcularNuevoRating(2, 4)).toBe(4);
    });

});
