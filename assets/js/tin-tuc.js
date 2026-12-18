(function () {
      const searchToggle = document.getElementById('header-search-toggle');
      const searchBar = document.getElementById('header-search-bar');
      const menuToggle = document.getElementById('mobile-menu-toggle');
      const mobileDrawer = document.getElementById('mobile-nav-drawer');
      if (searchToggle && searchBar) searchToggle.addEventListener('click', () => { searchBar.hidden = !searchBar.hidden; });
      if (menuToggle && mobileDrawer) menuToggle.addEventListener('click', () => { mobileDrawer.hidden = !mobileDrawer.hidden; });

      const newsSearch = document.getElementById('news-search');
      const topicButtons = document.querySelectorAll('.news-chip');
      const cards = document.querySelectorAll('.news-card');
      const emptyState = document.getElementById('news-empty');
      let activeTopic = 'all';

      function filterNews() {
        const query = (newsSearch ? newsSearch.value : '').trim().toLowerCase();
        let count = 0;
        cards.forEach((card) => {
          const topic = card.getAttribute('data-topic');
          const matchTopic = activeTopic === 'all' || topic === activeTopic;
          const matchQuery = !query || card.textContent.toLowerCase().includes(query);
          const show = matchTopic && matchQuery;
          card.hidden = !show;
          if (show) count++;
        });
        if (emptyState) emptyState.hidden = count > 0;
      }

      topicButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTopic = btn.getAttribute('data-topic');
          topicButtons.forEach((b) => {
            const isActive = b === btn;
            b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            b.className = isActive
              ? 'news-chip inline-flex items-center px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors'
              : 'news-chip inline-flex items-center px-4 py-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:bg-light-surface-container-low font-label text-label-md transition-colors';
          });
          filterNews();
        });
      });

      if (newsSearch) newsSearch.addEventListener('input', filterNews);
    })();
