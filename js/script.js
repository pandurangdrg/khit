

    const trigger = document.getElementById('committeesTrigger');
    const overlay = document.getElementById('megaOverlay');
    const menu = document.getElementById('megaMenu');
    const closeBtn = document.getElementById('closeMenu');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    trigger.addEventListener('click', e => {
      e.preventDefault();
      overlay.classList.add('active');
      menu.classList.add('active');
      // Close hamburger if open
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });

    closeBtn.addEventListener('click', () => {
      overlay.classList.remove('active');
      menu.classList.remove('active');
    });

    overlay.addEventListener('click', e => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        menu.classList.remove('active');
      }
    });

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  