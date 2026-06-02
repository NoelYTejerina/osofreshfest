/**
 * api.js — Servicio para manejar la comunicación con fuentes de datos externas.
 */

export class ApiService {
    static async fetchBreweries() {
        const response = await fetch('cervezas.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    }
}
