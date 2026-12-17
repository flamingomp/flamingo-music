// Match AppLanguage.matching, and let an explicit page URL win over detection.
(() => {
  const links = [...document.querySelectorAll('link[rel="alternate"][hreflang]')];
  const pages = new Map(links.map(link => [link.hreflang, link.href]));
  const key = 'flamingo.website.language';
  function match(code) {
    const tag = code.toLowerCase().replaceAll('_', '-');
    const base = tag.split('-')[0];
    if (base === 'zh') {
      return tag.includes('hant') || /^zh-(tw|hk|mo)/.test(tag) ? 'zh-Hant' : 'zh-Hans';
    }
    if (base === 'pt') return 'pt-BR';
    return base === 'in' ? 'id' : base;
  }
  if (/\/(?:index\.html)?$/.test(location.pathname)) {
    let saved;
    try { saved = localStorage.getItem(key); } catch {}
    const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
    const locale = pages.has(saved) ? saved : languages.map(match).find(lang => pages.has(lang));
    if (locale && locale !== 'en') {
      location.replace(pages.get(locale) + location.search + location.hash);
      return;
    }
  }
  document.addEventListener('click', event => {
    const choice = event.target.closest('a[hreflang]');
    if (!choice || !pages.has(choice.hreflang)) return;
    try { localStorage.setItem(key, choice.hreflang); } catch {}
  });
})();
