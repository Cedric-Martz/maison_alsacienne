(function () {
  const siteBase = document.querySelector('meta[name="maison-site-base"]')?.content.replace(/\/$/, '') || '';
  document.addEventListener('error', function (event) {
    if (!(event.target instanceof HTMLImageElement)) return;
    const image = event.target;
    image.classList.add('media-missing');
    const removable = image.closest('.archive-card, .carousel-slide');
    if (removable) {
      const galleryChanged = removable.classList.contains('archive-card');
      const carouselChanged = removable.classList.contains('carousel-slide');
      removable.remove();
      if (galleryChanged) {
        requestAnimationFrame(function () {
          const cards = [...document.querySelectorAll('.archive-card')];
          const total = cards.length;
          const totalLabel = document.querySelector('[data-filter="all"] span');
          if (totalLabel) totalLabel.textContent = total;
          document.querySelectorAll('[data-filter]:not([data-filter="all"])').forEach(function (filter) {
            filter.querySelector('span').textContent = cards.filter(card => card.dataset.year === filter.dataset.filter).length;
          });
          const headingCount = document.querySelector('.archive-intro strong');
          if (headingCount?.firstChild) headingCount.firstChild.nodeValue = total;
        });
      }
      window.dispatchEvent(new CustomEvent('mediaremoved', { detail: { galleryChanged, carouselChanged } }));
    }
  }, true);

  const supported = ['fr', 'de', 'en', 'es'];
  const pathname = siteBase && (window.location.pathname === siteBase || window.location.pathname.startsWith(siteBase + '/'))
    ? window.location.pathname.slice(siteBase.length)
    : window.location.pathname;
  const pathParts = pathname.split('/').filter(Boolean);
  const pathLocale = supported.includes(pathParts[0]) ? pathParts[0] : null;
  const currentLocale = pathLocale || 'fr';
  const page = pathLocale ? (pathParts.slice(1).join('/') || 'index.html') : (pathParts.at(-1) || 'index.html');
  const preferenceKey = 'maison-alsacienne-language';

  function urlFor(locale) {
    const suffix = page === 'index.html' ? '' : page;
    const route = locale === 'fr' ? `/${suffix}` : `/${locale}/${suffix}`;
    return siteBase + route;
  }

  window.addEventListener('DOMContentLoaded', function () {
    const headerBar = document.querySelector('.header .bar');
    if (!headerBar) return;

    const labels = { fr: 'FR', de: 'DE', en: 'EN', es: 'ES' };
    const languageNames = { fr: 'Français', de: 'Deutsch', en: 'English', es: 'Español' };
    const flags = { fr: '🇫🇷', de: '🇩🇪', en: '🇬🇧', es: '🇪🇸' };
    const menu = document.createElement('div');
    menu.className = 'language-menu';

    const toggle = document.createElement('button');
    toggle.className = 'language-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'language-options');
    toggle.innerHTML = `<span class="language-flag" aria-hidden="true">${flags[currentLocale]}</span><span class="language-current"><span class="language-name">${languageNames[currentLocale]}</span><span class="language-code">${labels[currentLocale]}</span></span><span class="language-chevron" aria-hidden="true"></span>`;

    const choices = document.createElement('nav');
    choices.id = 'language-options';
    choices.className = 'language-options';
    const ariaLabels = {
      fr: 'Choisir la langue',
      de: 'Sprache auswählen',
      en: 'Choose language',
      es: 'Elegir idioma'
    };
    toggle.setAttribute('aria-label', `${ariaLabels[currentLocale]} : ${languageNames[currentLocale]}`);
    choices.setAttribute('aria-label', ariaLabels[currentLocale]);
    supported.forEach(function (locale) {
      const link = document.createElement('a');
      link.href = urlFor(locale);
      link.hreflang = locale;
      link.lang = locale;
      link.innerHTML = `<span class="language-flag" aria-hidden="true">${flags[locale]}</span><span>${languageNames[locale]}</span><small>${labels[locale]}</small>`;
      link.title = languageNames[locale];
      link.setAttribute('aria-label', languageNames[locale]);
      link.dataset.language = locale;
      if (locale === currentLocale) link.setAttribute('aria-current', 'true');
      choices.append(link);
    });

    menu.append(toggle, choices);
    headerBar.append(menu);

    function setMenu(open) {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
      setMenu(!menu.classList.contains('open'));
    });
    choices.addEventListener('click', function (event) {
      const link = event.target.closest('[data-language]');
      if (link) {
        localStorage.setItem(preferenceKey, link.dataset.language);
        setMenu(false);
      }
    });
    document.addEventListener('click', function (event) {
      if (!menu.contains(event.target)) setMenu(false);
    });
    menu.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setMenu(false);
        toggle.focus();
      }
    });
  });
}());
