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
        // Animación de aparición al deslizar
        var hdr = document.querySelector('.site-header');
        window.addEventListener('scroll', function () { hdr && hdr.classList.toggle('scrolled', window.scrollY > 8); }, { passive: true });
        if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) { if (en.isIntersecting || en.boundingClientRect.top < 0) { en.target.classList.add('in'); io.unobserve(en.target); } });
            }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
            document.querySelectorAll('.sec-head, .fact, .card, details, .contact a, .about > div').forEach(function (el) {
                var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
                el.style.setProperty('--d', Math.min(sibs, 5) * 80 + 'ms');
                el.classList.add('reveal');
                io.observe(el);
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
