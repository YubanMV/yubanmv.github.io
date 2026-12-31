// ============================================================================
// Idioma y tema — compartido por todas las páginas del sitio
// ============================================================================

(function () {
  const root = document.documentElement;

  const savedLang = localStorage.getItem('lang') || 'es';
  const savedTheme = localStorage.getItem('theme') || 'light';
  root.setAttribute('data-lang', savedLang);
  root.setAttribute('data-theme', savedTheme);

  function updateThemeIcon(theme) {
    const icon = document.getElementById('theme-icon');
    if (!icon) return;
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }

  function updateLangButtons(lang) {
    const btnEs = document.getElementById('btn-es');
    const btnEn = document.getElementById('btn-en');
    if (btnEs) btnEs.classList.toggle('active', lang === 'es');
    if (btnEn) btnEn.classList.toggle('active', lang === 'en');
  }

  function updateCvLink(lang) {
    document.querySelectorAll('.cv-link-dynamic').forEach((cvLink) => {
      const base = cvLink.getAttribute('data-base') || '';
      cvLink.setAttribute('href', `${base}assets/docs/cv-${lang}.pdf`);
    });
  }

  function setLang(lang) {
    localStorage.setItem('lang', lang);
    root.setAttribute('data-lang', lang);
    updateLangButtons(lang);
    updateCvLink(lang);
  }

  function setTheme(theme) {
    localStorage.setItem('theme', theme);
    root.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateLangButtons(savedLang);
    updateThemeIcon(savedTheme);
    updateCvLink(savedLang);

    const btnEs = document.getElementById('btn-es');
    const btnEn = document.getElementById('btn-en');
    if (btnEs) btnEs.addEventListener('click', () => setLang('es'));
    if (btnEn) btnEn.addEventListener('click', () => setLang('en'));

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme');
        setTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    const navToggle = document.getElementById('nav-toggle');
    const headerNav = document.getElementById('header-nav');
    if (navToggle && headerNav) {
      navToggle.addEventListener('click', () => {
        headerNav.classList.toggle('nav-open');
      });
    }

    // Espacios para videos de YouTube: con data-youtube="ID" se muestra el video; vacío, el aviso
    document.querySelectorAll('.video-slot[data-youtube]').forEach((slot) => {
      const id = slot.getAttribute('data-youtube').trim();
      if (!id) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`;
      iframe.title = 'YouTube';
      iframe.loading = 'lazy';
      iframe.allowFullscreen = true;
      slot.replaceChildren(iframe);
    });

    // Al cambiar de idioma se pausan los videos, para que no siga corriendo el que se oculta
    document.querySelectorAll('.language-btn').forEach((btn) => {
      btn.addEventListener('click', () => document.querySelectorAll('.project-body video').forEach((v) => v.pause()));
    });

    // Ciclo de imágenes al pasar el mouse sobre tarjetas de proyecto o reconocimientos
    document.querySelectorAll('.proyecto-tarjeta[data-images], .reco-card[data-images]').forEach((proyecto) => {
      const imagenes = proyecto.getAttribute('data-images').split(',').map((img) => img.trim()).filter(Boolean);
      if (imagenes.length < 2) return;

      const imgElement = proyecto.querySelector('img');
      if (!imgElement) return;

      let index = 0;
      let intervalo;

      proyecto.addEventListener('mouseenter', () => {
        intervalo = setInterval(() => {
          imgElement.style.opacity = 0;
          setTimeout(() => {
            index = (index + 1) % imagenes.length;
            imgElement.src = imagenes[index];
            imgElement.style.opacity = 1;
          }, 250);
        }, 1400);
      });

      proyecto.addEventListener('mouseleave', () => {
        clearInterval(intervalo);
        index = 0;
        imgElement.style.opacity = 0;
        setTimeout(() => {
          imgElement.src = imagenes[0];
          imgElement.style.opacity = 1;
        }, 250);
      });
    });
  });
})();
