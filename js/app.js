/* =========================================================
   HUAYNA KALLAMI — app.js
   Menú móvil y control del placeholder del video.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const video = document.getElementById('project-video');
  const placeholder = document.getElementById('video-placeholder');

  if (video && placeholder) {
    const hidePlaceholder = () => {
      placeholder.style.display = 'none';
    };

    const showPlaceholder = () => {
      placeholder.style.display = 'flex';
    };

    video.addEventListener('loadedmetadata', hidePlaceholder);
    video.addEventListener('loadeddata', hidePlaceholder);
    video.addEventListener('error', showPlaceholder);

    showPlaceholder();
  }
});

