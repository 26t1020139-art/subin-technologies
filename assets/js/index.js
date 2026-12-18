(function () {
      const searchToggle = document.getElementById('header-search-toggle');
      const searchBar = document.getElementById('header-search-bar');
      const menuToggle = document.getElementById('mobile-menu-toggle');
      const mobileDrawer = document.getElementById('mobile-nav-drawer');

      if (searchToggle && searchBar) {
        searchToggle.addEventListener('click', function () {
          searchBar.hidden = !searchBar.hidden;
        });
      }
      if (menuToggle && mobileDrawer) {
        menuToggle.addEventListener('click', function () {
          mobileDrawer.hidden = !mobileDrawer.hidden;
        });
      }
    })();
