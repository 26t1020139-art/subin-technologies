(function () {
      const searchToggle = document.getElementById('header-search-toggle');
      const searchBar = document.getElementById('header-search-bar');
      const menuToggle = document.getElementById('mobile-menu-toggle');
      const mobileDrawer = document.getElementById('mobile-nav-drawer');
      if (searchToggle && searchBar) searchToggle.addEventListener('click', () => { searchBar.hidden = !searchBar.hidden; });
      if (menuToggle && mobileDrawer) menuToggle.addEventListener('click', () => { mobileDrawer.hidden = !mobileDrawer.hidden; });

      const searchInput = document.getElementById('product-search');
      const filterButtons = document.querySelectorAll('.filter-chip');
      const cards = document.querySelectorAll('.product-card');
      const emptyState = document.getElementById('product-empty');
      let activeFilter = 'all';

      function applyFilters() {
        const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
        let visibleCount = 0;
        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const text = card.textContent.toLowerCase();
          const matchCat = activeFilter === 'all' || cat === activeFilter;
          const matchQuery = !query || text.includes(query);
          const show = matchCat && matchQuery;
          card.hidden = !show;
          if (show) visibleCount++;
        });
        if (emptyState) emptyState.hidden = visibleCount > 0;
      }

      filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFilter = btn.getAttribute('data-filter');
          filterButtons.forEach((b) => {
            const isActive = b === btn;
            b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            b.className = isActive
              ? 'filter-chip inline-flex items-center px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors'
              : 'filter-chip inline-flex items-center px-4 py-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:bg-light-surface-container-low font-label text-label-md transition-colors';
          });
          applyFilters();
        });
      });

      if (searchInput) searchInput.addEventListener('input', applyFilters);
    })();
