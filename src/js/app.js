/**
 * app.js refactorizado:
 * - Uso de módulos (StorageService, ApiService, constantes, i18n).
 * - Optimización del cálculo de estadísticas (estado en memoria).
 * - Feedback UI (Toasts) y limpieza de datos.
 * - Soporte Bilingüe y Theming nativo.
 */

import { parseBeerStyle } from "./beerUtils.js";
import { StorageService } from "./storage.js";
import { ApiService } from "./api.js";
import { STORAGE_KEYS, DOM_ELEMENTS } from "./constants.js";
import { I18nService } from "./i18n.js";

class BeerFestivalApp {
    constructor() {
        this.breweries = [];
        this.totalBeersCount = 0;
        this.checkedBeersCount = 0;
        
        const savedLang = StorageService.get(STORAGE_KEYS.LANG, 'es');
        this.i18n = new I18nService(savedLang);
        
        this.init();
    }

    async init() {
        this.setupTheme();
        this.setupLangUI();
        this.updateStaticUI();
        this.setupHeaderFallback();
        this.setupUIControls();
        this.setupScrollToTop();
        
        await this.loadBreweries();
        if (this.breweries.length > 0) {
            this.calculateInitialStats();
            this.renderBreweries();
            this.updateStatsUI();
        }
    }

    setupTheme() {
        const savedTheme = StorageService.get(STORAGE_KEYS.THEME, 'light');
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeSwitchUI(savedTheme);
    }

    setupLangUI() {
        this.updateLangSwitchUI(this.i18n.getLang());
    }

    updateThemeSwitchUI(theme) {
        const themeBtn = document.getElementById(DOM_ELEMENTS.THEME_TOGGLE_BTN);
        if (themeBtn) {
            if (theme === 'dark') {
                themeBtn.classList.add('active');
            } else {
                themeBtn.classList.remove('active');
            }
        }
    }

    updateLangSwitchUI(lang) {
        const langBtn = document.getElementById(DOM_ELEMENTS.LANG_TOGGLE_BTN);
        if (langBtn) {
            if (lang === 'en') {
                langBtn.classList.add('active');
            } else {
                langBtn.classList.remove('active');
            }
        }
    }

    updateStaticUI() {
        // Update placeholders
        const searchInput = document.getElementById(DOM_ELEMENTS.SEARCH_INPUT);
        if (searchInput) searchInput.placeholder = this.i18n.t('search.brewery.placeholder');
        
        const styleInput = document.getElementById(DOM_ELEMENTS.STYLE_SEARCH_INPUT);
        if (styleInput) styleInput.placeholder = this.i18n.t('search.style.placeholder');

        // Update Labels
        const subtitle = document.getElementById('appSubtitle');
        if (subtitle) subtitle.textContent = this.i18n.t('app.subtitle');

        const statsBeersLabel = document.getElementById('statsBeersLabel');
        if (statsBeersLabel) statsBeersLabel.textContent = this.i18n.t('stats.beers');

        const statsCheckedLabel = document.getElementById('statsCheckedLabel');
        if (statsCheckedLabel) statsCheckedLabel.textContent = this.i18n.t('stats.checked');

        const clearBtn = document.getElementById(DOM_ELEMENTS.CLEAR_DATA_BTN);
        if (clearBtn) {
            clearBtn.textContent = this.i18n.t('btn.clearData');
            clearBtn.title = this.i18n.t('btn.clearData');
        }

        const scrollBtn = document.getElementById(DOM_ELEMENTS.SCROLL_TOP_BTN);
        if (scrollBtn) scrollBtn.title = this.i18n.t('btn.scrollTop');
    }

    setupHeaderFallback() {
        const logo = document.getElementById(DOM_ELEMENTS.HEADER_LOGO);
        if (logo) {
            logo.addEventListener('error', () => {
                logo.style.display = 'none';
                const fallback = document.getElementById(DOM_ELEMENTS.HEADER_FALLBACK);
                if (fallback) fallback.classList.remove('hidden');
            });
        }
    }

    setupUIControls() {
        const clearBtn = document.getElementById(DOM_ELEMENTS.CLEAR_DATA_BTN);
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                if(confirm(this.i18n.t('toast.clearData.confirm'))) {
                    localStorage.clear();
                    this.showToast(this.i18n.t('toast.clearData'));
                    setTimeout(() => window.location.reload(), 1500);
                }
            });
        }

        const themeBtn = document.getElementById(DOM_ELEMENTS.THEME_TOGGLE_BTN);
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', newTheme);
                StorageService.save(STORAGE_KEYS.THEME, newTheme);
                this.updateThemeSwitchUI(newTheme);
            });
        }

        const langBtn = document.getElementById(DOM_ELEMENTS.LANG_TOGGLE_BTN);
        if (langBtn) {
            langBtn.addEventListener('click', () => {
                const currentLang = this.i18n.getLang();
                const newLang = currentLang === 'es' ? 'en' : 'es';
                this.i18n.setLang(newLang);
                StorageService.save(STORAGE_KEYS.LANG, newLang);
                this.updateLangSwitchUI(newLang);
                
                // Actualizar interfaz completa
                this.updateStaticUI();
                this.renderBreweries();
                this.updateStatsUI();
            });
        }
    }

        /* Para ver el resto del codigo solitar por mensaje PM
      