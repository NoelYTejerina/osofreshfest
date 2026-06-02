import { test, expect } from '@playwright/test';

// =============================================================================
// OsoFreshFest 2026 — Suite completa de pruebas E2E con Playwright
// =============================================================================

test.describe('Oso Fresh Festival 2026 — Pruebas E2E', () => {

  // ---------------------------------------------------------------------------
  // Mock de datos: conjunto controlado de fábricas y cervezas
  // ---------------------------------------------------------------------------
  const mockBreweries = [
    {
      id: 'f1',
      nombre: 'Anspach & Hobday',
      Origen: 'Londres',
      logo: 'logos/Anspach&Hobday.webp',
      cervezas: [
        {
          id: 'c1',
          nombre: 'London Black - Nitro Porter - 4.4%',
          untappd_url: 'https://untappd.com/b/anspach-and-hobday-london-black/4268903',
          rating_untappd: 3.73,
          rating_count: 26836,
        },
        {
          id: 'c2',
          nombre: 'The IPA - English IPA - 6.0%',
          untappd_url: 'https://untappd.com/b/anspach-hobday-the-ipa/3636297',
          rating_untappd: 3.55,
          rating_count: 6363,
        },
      ],
    },
    {
      id: 'f2',
      nombre: 'Basqueland Brewing',
      Origen: 'Hernani',
      logo: 'logos/Basqueland.webp',
      cervezas: [
        {
          id: 'c3',
          nombre: 'Aupa - Pale Ale - 5.3%',
          untappd_url: 'https://untappd.com/b/basqueland-brewing-aupa/12345',
          rating_untappd: 3.65,
          rating_count: 1200,
        },
      ],
    },
  ];

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  /** Navega a la app con mock de datos y limpieza de localStorage */
  async function setupPage(page) {
    await page.route('**/cervezas.json', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockBreweries),
      });
    });

    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    // Recargamos tras limpiar localStorage para que la app arranque limpia
    await page.reload();
    await page.locator('.brewery-card').first().waitFor();
  }

  // ---------------------------------------------------------------------------
  // beforeEach — intercepta fetch y navega a la app
  // ---------------------------------------------------------------------------
  test.beforeEach(async ({ page }) => {
    await setupPage(page);
  });

  // ===========================================================================
  // 1. Carga inicial de la aplicación
  // ===========================================================================
  test('Carga inicial de la aplicación', async ({ page }) => {
    // Título de la página
    await expect(page).toHaveTitle('Festival Oso 2026');

    // Imagen de cabecera visible
    const headerImg = page.locator('#headerLogo');
    await expect(headerImg).toBeVisible();

    // Sección de búsqueda visible
    const searchSticky = page.locator('.search-sticky');
    await expect(searchSticky).toBeVisible();

    // Estadísticas: 3 cervezas totales, 0 probadas
    await expect(page.locator('#beersCount')).toHaveText('3');
    await expect(page.locator('#beersChecked')).toHaveText('0');

    // Se renderizan las 2 tarjetas de fábricas
    const breweryCards = page.locator('.brewery-card');
    await expect(breweryCards).toHaveCount(2);

    // Se renderizan los 3 items de cervezas
    const beerItems = page.locator('.beer-item');
    await expect(beerItems).toHaveCount(3);
  });

  // ===========================================================================
  // 2. Búsqueda por nombre de fábrica
  // ===========================================================================
  test('Búsqueda por nombre de fábrica', async ({ page }) => {
    const searchInput = page.locator('#searchInput');

    // Escribir "Anspach" → solo Anspach visible
    await searchInput.fill('Anspach');
    const anspachCard = page.locator('.brewery-card:has-text("Anspach & Hobday")');
    const basquelandCard = page.locator('.brewery-card:has-text("Basqueland Brewing")');
    await expect(anspachCard).toBeVisible();
    await expect(basquelandCard).toBeHidden();

    // Limpiar búsqueda → ambas visibles
    await searchInput.fill('');
    await expect(anspachCard).toBeVisible();
    await expect(basquelandCard).toBeVisible();

    // Texto sin coincidencia → aparece estado vacío
    await searchInput.fill('ZZZnoexiste');
    const emptyState = page.locator('#emptyStateMsg');
    await expect(emptyState).toBeVisible();
  });

  // ===========================================================================
  // 3. Búsqueda por estilo de cerveza
  // ===========================================================================
  test('Búsqueda por estilo de cerveza', async ({ page }) => {
    const styleInput = page.locator('#styleSearchInput');

    // Escribir "IPA" → "English IPA" coincide; "Nitro Porter" y "Pale Ale" no
    await styleInput.fill('IPA');

    // Anspach visible (tiene "English IPA")
    const anspachCard = page.locator('.brewery-card:has-text("Anspach & Hobday")');
    await expect(anspachCard).toBeVisible();

    // Dentro de Anspach: The IPA visible, London Black oculta
    const theIPA = page.locator('.beer-item:has-text("The IPA")');
    const londonBlack = page.locator('.beer-item:has-text("London Black")');
    await expect(theIPA).toBeVisible();
    await expect(londonBlack).toHaveClass(/hidden-by-style/);

    // Basqueland oculta (Pale Ale no contiene "ipa")
    const basquelandCard = page.locator('.brewery-card:has-text("Basqueland Brewing")');
    await expect(basquelandCard).toBeHidden();

    // Limpiar → todas las cervezas visibles de nuevo
    await styleInput.fill('');
    await expect(londonBlack).not.toHaveClass(/hidden-by-style/);
    await expect(theIPA).not.toHaveClass(/hidden-by-style/);
    await expect(basquelandCard).toBeVisible();
  });

  // ===========================================================================
  // 4. Búsqueda combinada (fábrica + estilo)
  // ===========================================================================
  test('Búsqueda combinada de fábrica y estilo', async ({ page }) => {
    const searchInput = page.locator('#searchInput');
    const styleInput = page.locator('#styleSearchInput');

    // Filtrar fábrica "Anspach" + estilo "porter"
    await searchInput.fill('Anspach');
    await styleInput.fill('porter');

    // La tarjeta de Anspach está visible
    const anspachCard = page.locator('.brewery-card:has-text("Anspach & Hobday")');
    await expect(anspachCard).toBeVisible();

    // London Black (Nitro Porter) visible, The IPA oculta por estilo
    const londonBlack = page.locator('.beer-item:has-text("London Black")');
    const theIPA = page.locator('.beer-item:has-text("The IPA")');
    await expect(londonBlack).not.toHaveClass(/hidden-by-style/);
    await expect(theIPA).toHaveClass(/hidden-by-style/);

    // Basqueland oculta (no coincide con "Anspach")
    const basquelandCard = page.locator('.brewery-card:has-text("Basqueland Brewing")');
    await expect(basquelandCard).toBeHidden();
  });

  // ===========================================================================
  // 5. Filtrado por abecedario (carrusel de letras)
  // ===========================================================================
  test('Filtrado por abecedario y carrusel de letras', async ({ page }) => {
    // Las flechas del carrusel existen y son visibles
    const leftArrow = page.locator('#carouselLeftBtn');
    const rightArrow = page.locator('#carouselRightBtn');
    await expect(leftArrow).toBeVisible();
    await expect(rightArrow).toBeVisible();

    // Click en la letra "A": el carrusel clona los botones 3x para scroll infinito,
    // lo que hace que .first() resuelva a un clon dentro del overflow:hidden del
    // contenedor. En Firefox/WebKit esto impide el click de Playwright. Usamos
    // JavaScript directo para simular el click en cualquier botón "A" visible.
    await page.evaluate(() => {
      const btn = document.querySelector('.letter-btn[data-letter="A"]');
      if (btn) btn.click();
    });

    // Tras el click, la app hace scroll hacia la fábrica Anspach.
    // Verificamos que el brewery-f1 está en el viewport (o al menos que existe).
    const anspachBrewery = page.locator('#brewery-f1');
    await expect(anspachBrewery).toBeVisible();

    // Click en flecha derecha debe funcionar sin errores
    await rightArrow.click();
    // Click en flecha izquierda debe funcionar sin errores
    await leftArrow.click();
  });

  // ===========================================================================
  // 6. Marcar cerveza como probada (checkbox)
  // ===========================================================================
  test('Marcar cerveza como probada actualiza estado y contador', async ({ page }) => {
    const beerItem = page.locator('.beer-item[data-id="f1-c1"]');
    const checkbox = beerItem.locator('input.beer-checkbox');

    // Inicialmente sin marcar
    await expect(checkbox).not.toBeChecked();
    await expect(beerItem).not.toHaveClass(/checked-beer/);

    // Marcar
    await checkbox.click();
    await expect(checkbox).toBeChecked();
    await expect(beerItem).toHaveClass(/checked-beer/);

    // Contador actualizado a 1
    await expect(page.locator('#beersChecked')).toHaveText('1');

    // Aparece un toast con "probada" o "🍻"
    const toast = page.locator('.toast-message').last();
    await expect(toast).toBeVisible();
    const toastText = await toast.textContent();
    expect(toastText).toMatch(/probada|🍻/);

    // Desmarcar
    await checkbox.click();
    await expect(checkbox).not.toBeChecked();
    await expect(beerItem).not.toHaveClass(/checked-beer/);
    await expect(page.locator('#beersChecked')).toHaveText('0');
  });

  // ===========================================================================
  // 7. Persistencia en localStorage (checkbox)
  // ===========================================================================
  test('Persistencia del checkbox tras recarga', async ({ page }) => {
    const checkbox = page.locator('.beer-item[data-id="f1-c1"] input.beer-checkbox');

    // Marcar cerveza
    await checkbox.click();
    await expect(checkbox).toBeChecked();
    await expect(page.locator('#beersChecked')).toHaveText('1');

    // Recargar página (el route mock sigue activo)
    await page.reload();
    await page.locator('.brewery-card').first().waitFor();

    // Tras la recarga, sigue marcada y el contador en 1
    const checkboxAfter = page.locator('.beer-item[data-id="f1-c1"] input.beer-checkbox');
    await expect(checkboxAfter).toBeChecked();
    await expect(page.locator('#beersChecked')).toHaveText('1');
  });

  // ===========================================================================
  // 8. Sistema de valoración con estrellas (rating)
  // ===========================================================================
  test('Sistema de valoración con estrellas del usuario', async ({ page }) => {
    const beerItem = page.locator('.beer-item[data-id="f1-c1"]');
    // Localizar el primer rating-block (user rating) dentro del beer-item
    const userRatingBlock = beerItem.locator('.rating-block').first();
    const starsContainer = userRatingBlock.locator('.stars-container');
    const stars = starsContainer.locator('.star');
    const ratingValue = userRatingBlock.locator('.rating-value');

    // Inicialmente: "Sin rating" y todas las estrellas vacías
    await expect(ratingValue).toHaveText('Sin rating');

    // Click en la 3ª estrella (índice 2)
    await stars.nth(2).click();

    // Rating muestra "3/5"
    await expect(ratingValue).toHaveText('3/5');

    // 3 estrellas rellenas, 2 vacías
    for (let i = 0; i < 3; i++) {
      await expect(stars.nth(i)).toHaveClass(/filled/);
    }
    for (let i = 3; i < 5; i++) {
      await expect(stars.nth(i)).toHaveClass(/empty/);
    }

    // Aparece un toast
    const toast = page.locator('.toast-message').last();
    await expect(toast).toBeVisible();

    // Click en la misma estrella (3ª) → reset a 0
    await stars.nth(2).click();
    await expect(ratingValue).toHaveText('Sin rating');
    for (let i = 0; i < 5; i++) {
      await expect(stars.nth(i)).toHaveClass(/empty/);
    }
  });

  // ===========================================================================
  // 9. Badge de 5 estrellas
  // ===========================================================================
  test('Badge de 5 estrellas al valorar con máxima puntuación', async ({ page }) => {
    const beerItem = page.locator('.beer-item[data-id="f1-c1"]');
    const userRatingBlock = beerItem.locator('.rating-block').first();
    const stars = userRatingBlock.locator('.stars-container .star');
    const ratingValue = userRatingBlock.locator('.rating-value');

    // Click en la 5ª estrella
    await stars.nth(4).click();

    // El beer-item obtiene la clase 'five-stars'
    await expect(beerItem).toHaveClass(/five-stars/);

    // Rating muestra "5/5"
    await expect(ratingValue).toHaveText('5/5');

    // Toast con "5 estrellas" o "⭐"
    const toast = page.locator('.toast-message').last();
    await expect(toast).toBeVisible();
    const toastText = await toast.textContent();
    expect(toastText).toMatch(/5 estrellas|⭐/);
  });

  // ===========================================================================
  // 10. Rating de Untappd (solo lectura)
  // ===========================================================================
  test('Rating de Untappd es de solo lectura y muestra valores correctos', async ({ page }) => {
    const beerItem = page.locator('.beer-item[data-id="f1-c1"]');
    // El segundo rating-block es el de Untappd
    const untappdBlock = beerItem.locator('.rating-block').nth(1);
    const untappdStars = untappdBlock.locator('.stars-container .star');
    const untappdValue = untappdBlock.locator('.rating-value');

    // Las estrellas de Untappd tienen clase 'readonly'
    const starCount = await untappdStars.count();
    expect(starCount).toBe(5);
    for (let i = 0; i < 5; i++) {
      await expect(untappdStars.nth(i)).toHaveClass(/readonly/);
    }

    // Muestra el rating numérico y el conteo de votos
    const valueText = await untappdValue.textContent();
    expect(valueText).toContain('3.73');
    expect(valueText).toContain('26836');
  });

  // ===========================================================================
  // 11. Enlace a Untappd
  // ===========================================================================
  test('Cada cerveza tiene un enlace correcto a Untappd', async ({ page }) => {
    // Primera cerveza: London Black
    const link1 = page.locator('.beer-item[data-id="f1-c1"] .untappd-link');
    await expect(link1).toHaveAttribute('href', 'https://untappd.com/b/anspach-and-hobday-london-black/4268903');
    await expect(link1).toHaveAttribute('target', '_blank');

    // Segunda cerveza: The IPA
    const link2 = page.locator('.beer-item[data-id="f1-c2"] .untappd-link');
    await expect(link2).toHaveAttribute('href', 'https://untappd.com/b/anspach-hobday-the-ipa/3636297');
    await expect(link2).toHaveAttribute('target', '_blank');

    // Tercera cerveza: Aupa
    const link3 = page.locator('.beer-item[data-id="f2-c3"] .untappd-link');
    await expect(link3).toHaveAttribute('href', 'https://untappd.com/b/basqueland-brewing-aupa/12345');
    await expect(link3).toHaveAttribute('target', '_blank');
  });

  // ===========================================================================
  // 12. Modo Oscuro / Claro (Theme Toggle)
  // ===========================================================================
  test('Modo oscuro y claro alterna correctamente y persiste', async ({ page }) => {
    const themeBtn = page.locator('#themeToggleBtn');
    const html = page.locator('html');

    // Estado inicial: tema claro
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(themeBtn).not.toHaveClass(/active/);

    // Click → tema oscuro
    await themeBtn.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(themeBtn).toHaveClass(/active/);

    // Click → tema claro de nuevo
    await themeBtn.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(themeBtn).not.toHaveClass(/active/);

    // Activar oscuro y recargar para verificar persistencia
    await themeBtn.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await page.locator('.brewery-card').first().waitFor();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('#themeToggleBtn')).toHaveClass(/active/);
  });

  // ===========================================================================
  // 13. Cambio de idioma (Language Toggle)
  // ===========================================================================
  test('Cambio de idioma alterna entre español e inglés y persiste', async ({ page }) => {
    const langBtn = page.locator('#langToggleBtn');
    const statsBeersLabel = page.locator('#statsBeersLabel');
    const statsCheckedLabel = page.locator('#statsCheckedLabel');

    // Estado inicial: español
    await expect(statsBeersLabel).toHaveText('Cervezas:');
    await expect(statsCheckedLabel).toHaveText('Probadas:');
    await expect(langBtn).not.toHaveClass(/active/);

    // Click → inglés
    await langBtn.click();
    await expect(statsBeersLabel).toHaveText('Beers:');
    await expect(statsCheckedLabel).toHaveText('Tasted:');
    await expect(langBtn).toHaveClass(/active/);

    // Verificar que los placeholders cambiaron
    const styleInput = page.locator('#styleSearchInput');
    await expect(styleInput).toHaveAttribute('placeholder', 'Style');

    // Click → volver a español
    await langBtn.click();
    await expect(statsBeersLabel).toHaveText('Cervezas:');
    await expect(statsCheckedLabel).toHaveText('Probadas:');
    await expect(langBtn).not.toHaveClass(/active/);
    await expect(styleInput).toHaveAttribute('placeholder', 'Estilo');

    // Verificar persistencia: poner inglés, recargar
    await langBtn.click();
    await expect(statsBeersLabel).toHaveText('Beers:');

    await page.reload();
    await page.locator('.brewery-card').first().waitFor();

    await expect(page.locator('#statsBeersLabel')).toHaveText('Beers:');
    await expect(page.locator('#statsCheckedLabel')).toHaveText('Tasted:');
    await expect(page.locator('#langToggleBtn')).toHaveClass(/active/);
  });

  // ===========================================================================
  // 14. Botón Limpiar Datos
  // ===========================================================================
  test('Botón Limpiar Datos borra progreso tras confirmar', async ({ page }) => {
    // Primero: marcar una cerveza y asignar un rating
    const checkbox = page.locator('.beer-item[data-id="f1-c1"] input.beer-checkbox');
    await checkbox.click();
    await expect(checkbox).toBeChecked();

    const userStars = page.locator('.beer-item[data-id="f1-c1"] .rating-block').first()
      .locator('.stars-container .star');
    await userStars.nth(3).click(); // 4 estrellas

    const ratingValue = page.locator('.beer-item[data-id="f1-c1"] .rating-block').first()
      .locator('.rating-value');
    await expect(ratingValue).toHaveText('4/5');

    // Registrar handler para el diálogo confirm ANTES de hacer click
    page.on('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');
      await dialog.accept();
    });

    // Click en botón Limpiar Datos
    const clearBtn = page.locator('#clearDataBtn');
    await clearBtn.click();

    // La app recarga tras 1.5s — esperamos a que la recarga se complete
    await page.waitForLoadState('load');
    await page.locator('.brewery-card').first().waitFor();

    // Tras la recarga, todo reseteado
    const checkboxAfter = page.locator('.beer-item[data-id="f1-c1"] input.beer-checkbox');
    await expect(checkboxAfter).not.toBeChecked();
    await expect(page.locator('#beersChecked')).toHaveText('0');

    const ratingAfter = page.locator('.beer-item[data-id="f1-c1"] .rating-block').first()
      .locator('.rating-value');
    await expect(ratingAfter).toHaveText('Sin rating');
  });

  // ===========================================================================
  // 15. Botón Scroll to Top
  // ===========================================================================
  test('Botón Scroll to Top aparece al hacer scroll y vuelve arriba', async ({ page }) => {
    const scrollBtn = page.locator('#scrollTopBtn');

    // Inicialmente oculto (tiene clase 'hidden')
    await expect(scrollBtn).toHaveClass(/hidden/);

    // Hacer scroll hacia abajo (> 300px)
    await page.evaluate(() => window.scrollTo(0, 500));

    // Esperar a que se quite la clase 'hidden'
    await expect(scrollBtn).not.toHaveClass(/hidden/);

    // Click en el botón → vuelve arriba
    await scrollBtn.click();

    // Esperar a que scrollY vuelva a 0 (o muy cerca)
    await page.waitForFunction(() => window.scrollY < 50);

    // El botón debe volver a estar oculto
    await expect(scrollBtn).toHaveClass(/hidden/);
  });

  // ===========================================================================
  // 16. Estado vacío (Empty State)
  // ===========================================================================
  test('Estado vacío aparece cuando no hay resultados', async ({ page }) => {
    const searchInput = page.locator('#searchInput');

    // Búsqueda sin resultados
    await searchInput.fill('XYZNOEXISTE');

    // El mensaje de estado vacío aparece
    const emptyState = page.locator('#emptyStateMsg');
    await expect(emptyState).toBeVisible();
    await expect(emptyState).toHaveClass(/empty-state/);

    // Contiene contenido textual significativo
    const emptyContent = await emptyState.textContent();
    expect(emptyContent.length).toBeGreaterThan(0);

    // Limpiar búsqueda → desaparece el estado vacío
    await searchInput.fill('');
    await expect(emptyState).not.toBeVisible();
  });

  // ===========================================================================
  // 17. Persistencia del rating con estrellas
  // ===========================================================================
  test('Persistencia del rating con estrellas tras recarga', async ({ page }) => {
    const beerItem = page.locator('.beer-item[data-id="f1-c2"]');
    const userRatingBlock = beerItem.locator('.rating-block').first();
    const stars = userRatingBlock.locator('.stars-container .star');
    const ratingValue = userRatingBlock.locator('.rating-value');

    // Asignar 4 estrellas
    await stars.nth(3).click();
    await expect(ratingValue).toHaveText('4/5');

    // Recargar página
    await page.reload();
    await page.locator('.brewery-card').first().waitFor();

    // Verificar que el rating persiste
    const ratingAfter = page.locator('.beer-item[data-id="f1-c2"] .rating-block').first()
      .locator('.rating-value');
    await expect(ratingAfter).toHaveText('4/5');

    // Verificar estrellas: 4 filled, 1 empty
    const starsAfter = page.locator('.beer-item[data-id="f1-c2"] .rating-block').first()
      .locator('.stars-container .star');
    for (let i = 0; i < 4; i++) {
      await expect(starsAfter.nth(i)).toHaveClass(/filled/);
    }
    await expect(starsAfter.nth(4)).toHaveClass(/empty/);
  });

  // ===========================================================================
  // 18. Header fallback (error de imagen)
  // ===========================================================================
  test('Header fallback se muestra cuando la imagen de cabecera falla', async ({ page }) => {
    // Verificamos que el fallback funciona provocando un error en la imagen.
    // Usamos page.evaluate para simular el evento error directamente en el img,
    // ya que route.abort() no dispara onerror de forma consistente en todos los navegadores.
    const headerImg = page.locator('#headerLogo');
    await expect(headerImg).toBeVisible();

    // Disparar el evento 'error' manualmente en la imagen del header
    await page.evaluate(() => {
      const img = document.getElementById('headerLogo');
      if (img) {
        img.dispatchEvent(new Event('error'));
      }
    });

    // El fallback debe estar visible (sin clase 'hidden')
    const fallback = page.locator('#headerFallback');
    await expect(fallback).toBeVisible();
    await expect(fallback).not.toHaveClass(/hidden/);

    // La imagen original debe estar oculta
    await expect(headerImg).toBeHidden();
  });

  // ===========================================================================
  // 19. Footer
  // ===========================================================================
  test('Footer es visible y contiene enlaces correctos', async ({ page }) => {
    // Footer visible
    const footer = page.locator('.page-footer');
    await expect(footer).toBeVisible();

    // Enlace al festival
    const festivalLink = page.locator('[data-test="footer-link-festival"]');
    await expect(festivalLink).toHaveAttribute('href', 'https://osobrewco.com/pages/fresh-festival');
    await expect(festivalLink).toHaveAttribute('target', '_blank');

    // Enlace a OsoBrewCo
    const osobrewLink = page.locator('[data-test="footer-link-osobrew"]');
    await expect(osobrewLink).toHaveAttribute('href', 'https://osobrewco.com/');
    await expect(osobrewLink).toHaveAttribute('target', '_blank');
  });
});
