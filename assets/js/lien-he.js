(function () {
      const searchToggle = document.getElementById('header-search-toggle');
      const searchBar = document.getElementById('header-search-bar');
      const menuToggle = document.getElementById('mobile-menu-toggle');
      const mobileDrawer = document.getElementById('mobile-nav-drawer');
      if (searchToggle && searchBar) searchToggle.addEventListener('click', () => { searchBar.hidden = !searchBar.hidden; });
      if (menuToggle && mobileDrawer) menuToggle.addEventListener('click', () => { mobileDrawer.hidden = !mobileDrawer.hidden; });

      const contactForm = document.getElementById('contact-form');
      const contactSuccess = document.getElementById('contact-success');
      if (contactForm && contactSuccess) {
        contactForm.addEventListener('submit', (e) => {
          e.preventDefault();
          contactSuccess.hidden = false;
          contactForm.reset();
        });
      }
    })();
