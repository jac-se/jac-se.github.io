// Comentarios con giscus (usa GitHub Discussions, gratis, sin base de datos propia).
// Para activarlos: 1) activa Discussions en el repo, 2) instala la app giscus,
// 3) copia repoId y categoryId desde https://giscus.app y pégalos aquí.
(function () {
    var CONFIG = {
        repo: 'jac-se/LandingPage.github.io',
        repoId: '',      // p. ej. R_kgDOxxxxxx
        category: 'Comentarios',
        categoryId: ''   // p. ej. DIC_kwDOxxxxxx
    };
    var sec = document.getElementById('comentarios');
    if (!sec || !CONFIG.repoId || !CONFIG.categoryId) return;   // sin configurar: sección oculta
    sec.hidden = false;
    var s = document.createElement('script');
    s.src = 'https://giscus.app/client.js';
    s.async = true; s.crossOrigin = 'anonymous';
    var a = {
        'data-repo': CONFIG.repo, 'data-repo-id': CONFIG.repoId,
        'data-category': CONFIG.category, 'data-category-id': CONFIG.categoryId,
        'data-mapping': 'pathname', 'data-strict': '0', 'data-reactions-enabled': '1',
        'data-emit-metadata': '0', 'data-input-position': 'top', 'data-loading': 'lazy',
        'data-lang': sec.dataset.lang || 'es',
        'data-theme': document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
    };
    Object.keys(a).forEach(function (k) { s.setAttribute(k, a[k]); });
    document.getElementById('giscus-box').appendChild(s);
    document.getElementById('theme-toggle').addEventListener('click', function () {
        var f = document.querySelector('iframe.giscus-frame');
        if (f) f.contentWindow.postMessage({ giscus: { setConfig: { theme: document.documentElement.dataset.theme } } }, 'https://giscus.app');
    });
})();
