// Tema claro/oscuro + menú móvil. El contenido y los idiomas son HTML estático (SEO).
(function () {
    var root = document.documentElement;
    var saved = localStorage.getItem('theme');
    var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'dark' : 'light';

    document.addEventListener('DOMContentLoaded', function () {
        var t = document.getElementById('theme-toggle');
        function paint() { t.textContent = root.dataset.theme === 'dark' ? '☀️' : '🌙'; }
        if (t) {
            paint();
            t.addEventListener('click', function () {
                root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
                localStorage.setItem('theme', root.dataset.theme);
                paint();
            });
        }
        var m = document.getElementById('menu-btn'), nav = document.getElementById('nav');
        if (m && nav) {
            m.addEventListener('click', function () {
                var open = nav.classList.toggle('open');
                m.setAttribute('aria-expanded', open);
            });
            nav.addEventListener('click', function (e) {
                if (e.target.tagName === 'A') { nav.classList.remove('open'); m.setAttribute('aria-expanded', 'false'); }
            });
        }
    });
})();
