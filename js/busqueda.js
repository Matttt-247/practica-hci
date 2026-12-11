/**
 * Proyecto: Salud y Bienestar (ODS 3)
 * HU-02 - Búsqueda filtrada y sugerencia sociosanitaria.
 * Se activa desde el formulario de HU-02 o desde HU-01 / enlaces con ?q=Tema
 */
document.addEventListener('DOMContentLoaded', () => {

  // 1. DOM
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');
  const cardsGrid = document.getElementById('cardsGrid');
  const cards = document.querySelectorAll('.card-item');
  const noResultsContainer = document.getElementById('noResultsContainer');
  const noResultsText = document.getElementById('noResultsText');
  const suggestionBtn = document.getElementById('suggestionBtn');
  const resetSearchBtn = document.getElementById('resetSearchBtn');

  const SUGGESTED_TERM = 'Tuberculosis';

  // Minúsculas y sin tildes: "Vacunación" == "vacunacion"
  const normalizar = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  // 2. BÚSQUEDA Y FILTRADO
  function executeSearch() {
    const original = searchInput.value.trim();
    const query = normalizar(original);

    if (query === '') {
      resetView();
      return;
    }

    let matchesCount = 0;
    cards.forEach(card => {
      const title = normalizar(card.getAttribute('data-title'));
      const tags = normalizar(card.getAttribute('data-tags'));
      if (title.includes(query) || tags.includes(query)) {
        card.classList.remove('hidden');
        matchesCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    // 3. ESTADO DE LA INTERFAZ
    if (matchesCount === 0) {
      cardsGrid.classList.add('hidden');
      noResultsContainer.classList.remove('hidden');
      noResultsText.textContent = `No encontramos resultados para "${original}".`;
    } else {
      cardsGrid.classList.remove('hidden');
      noResultsContainer.classList.add('hidden');
    }
  }

  function resetView() {
    searchInput.value = '';
    cardsGrid.classList.remove('hidden');
    noResultsContainer.classList.add('hidden');
    cards.forEach(card => card.classList.remove('hidden'));
  }

  // 4. EVENTOS
  // Enviar el formulario (botón Buscar o tecla Enter) sin recargar la página.
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    executeSearch();
  });

  suggestionBtn.addEventListener('click', () => {
    searchInput.value = SUGGESTED_TERM;
    executeSearch();
  });

  resetSearchBtn.addEventListener('click', () => {
    resetView();
    searchInput.focus();
  });

  // 5. Si llegamos con ?q=... (desde HU-01 o búsquedas frecuentes), buscar de inmediato.
  const q = new URLSearchParams(window.location.search).get('q');
  if (q) {
    searchInput.value = q;
    executeSearch();
    document.getElementById('resultados').scrollIntoView();
  }
});
