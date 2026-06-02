/**
 * Diccionario de Internacionalización (i18n)
 */

export const translations = {
    es: {
        // Interfaz Principal
        "app.subtitle": "Descubre las mejores cervezas del mundo",
        "search.brewery.placeholder": "Brewery",
        "search.style.placeholder": "Estilo",
        "stats.beers": "Cervezas:",
        "stats.checked": "Probadas:",
        "btn.clearData": "Limpiar datos 🗑️",
        "btn.scrollTop": "Volver arriba ↑",
        
        // Tarjetas
        "beer.check": "Bebida",
        "beer.myRating": "Mi rating",
        "beer.untappdRating": "Untappd",
        "beer.votes": "votos",
        "beer.noRating": "Sin rating",
        "beer.link": "🍺 Ver en Untappd",
        
        // Mensajes de Estado
        "empty.brewery.title": "Fabricante no encontrado 🏭",
        "empty.brewery.desc": "Intenta buscar con otro nombre.",
        "empty.generic.title": "No se encontraron cervezas 🍻",
        "empty.generic.desc": "Intenta con otros términos de búsqueda.",
        "error.title": "Error al cargar las cervezas 🍺",
        "error.desc": "No se pudo cargar la información. Verifica tu conexión e inténtalo de nuevo.",
        
        // Toasts
        "toast.clearData": "Datos borrados correctamente 🗑️",
        "toast.clearData.confirm": "¿Estás seguro de que quieres borrar todos tus progresos y valoraciones? Esta acción no se puede deshacer.",
        "toast.checked": "¡Cerveza probada! 🍻",
        "toast.5stars": "¡Excelente valoración de 5 estrellas! ⭐",
        "toast.saved": "Valoración de {rating} guardada",
        "toast.removed": "Valoración eliminada"
    },
    en: {
        // Main Interface
        "app.subtitle": "Discover the best beers in the world",
        "search.brewery.placeholder": "Brewery",
        "search.style.placeholder": "Style",
        "stats.beers": "Beers:",
        "stats.checked": "Tasted:",
        "btn.clearData": "Clear data 🗑️",
        "btn.scrollTop": "Scroll to top ↑",
        
        // Cards
        "beer.check": "Tasted",
        "beer.myRating": "My rating",
        "beer.untappdRating": "Untappd",
        "beer.votes": "votes",
        "beer.noRating": "No rating",
        "beer.link": "🍺 View on Untappd",
        
        // State Messages
        "empty.brewery.title": "Brewery not found 🏭",
        "empty.brewery.desc": "Try searching with another name.",
        "empty.generic.title": "No beers found 🍻",
        "empty.generic.desc": "Try with other search terms.",
        "error.title": "Error loading beers 🍺",
        "error.desc": "Could not load the information. Check your connection and try again.",
        
        // Toasts
        "toast.clearData": "Data cleared successfully 🗑️",
        "toast.clearData.confirm": "Are you sure you want to delete all your progress and ratings? This action cannot be undone.",
        "toast.checked": "Beer tasted! 🍻",
        "toast.5stars": "Excellent 5-star rating! ⭐",
        "toast.saved": "Rating of {rating} saved",
        "toast.removed": "Rating removed"
    }
};

export class I18nService {
    constructor(lang = 'es') {
        this.currentLang = lang;
    }

    setLang(lang) {
        if (translations[lang]) {
            this.currentLang = lang;
        }
    }

    getLang() {
        return this.currentLang;
    }

    t(key, params = {}) {
        let text = translations[this.currentLang][key] || key;
        
        // Reemplazar parámetros como {rating}
        for (const [k, v] of Object.entries(params)) {
            text = text.replace(`{${k}}`, v);
        }
        
        return text;
    }
}
