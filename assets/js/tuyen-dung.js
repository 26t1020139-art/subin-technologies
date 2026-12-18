(function () {
      const searchToggle = document.getElementById('header-search-toggle');
      const searchBar = document.getElementById('header-search-bar');
      const menuToggle = document.getElementById('mobile-menu-toggle');
      const mobileDrawer = document.getElementById('mobile-nav-drawer');
      if (searchToggle && searchBar) searchToggle.addEventListener('click', () => { searchBar.hidden = !searchBar.hidden; });
      if (menuToggle && mobileDrawer) menuToggle.addEventListener('click', () => { mobileDrawer.hidden = !mobileDrawer.hidden; });

      const jobChips = document.querySelectorAll('.job-chip');
      const jobCards = document.querySelectorAll('.job-card');
      jobChips.forEach((btn) => {
        btn.addEventListener('click', () => {
          const dept = btn.getAttribute('data-dept');
          jobChips.forEach((b) => {
            const isActive = b === btn;
            b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            b.className = isActive
              ? 'job-chip inline-flex items-center px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md'
              : 'job-chip inline-flex items-center px-4 py-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface-variant font-label text-label-md';
          });
          jobCards.forEach((card) => {
            card.hidden = dept !== 'all' && card.getAttribute('data-dept') !== dept;
          });
        });
      });

      const selectEl = document.getElementById('job-position-select');
      document.querySelectorAll('.apply-select').forEach((link) => {
        link.addEventListener('click', () => {
          if (selectEl) selectEl.value = link.getAttribute('data-position');
        });
      });

      const form = document.getElementById('career-form');
      const success = document.getElementById('career-success');
      if (form && success) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          success.hidden = false;
          form.reset();
        });
      }
    })();
