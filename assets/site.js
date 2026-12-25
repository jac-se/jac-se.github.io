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
        // Panel de accesibilidad: tamaño de texto, contraste y movimiento
        var ab = document.getElementById('a11y-btn'), ap = document.getElementById('a11y-panel');
        if (ab && ap) {
            var st; try { st = JSON.parse(localStorage.getItem('a11y') || '{}'); } catch (e) { st = {}; }
            var sizeBtns = ap.querySelectorAll('[data-size]');
            var cBtn = document.getElementById('a11y-contrast'), mBtn = document.getElementById('a11y-motion');
            function apply() {
                if (st.size) root.dataset.size = st.size; else delete root.dataset.size;
                if (st.contrast) root.dataset.contrast = 'high'; else delete root.dataset.contrast;
                if (st.motion) root.dataset.motion = 'reduce'; else delete root.dataset.motion;
                sizeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String((b.dataset.size || '') === (st.size || ''))); });
                cBtn.setAttribute('aria-pressed', String(!!st.contrast));
                mBtn.setAttribute('aria-pressed', String(!!st.motion));
                localStorage.setItem('a11y', JSON.stringify(st));
            }
            sizeBtns.forEach(function (b) { b.addEventListener('click', function () { st.size = b.dataset.size; apply(); }); });
            cBtn.addEventListener('click', function () { st.contrast = !st.contrast; apply(); });
            mBtn.addEventListener('click', function () { st.motion = !st.motion; apply(); });
            document.getElementById('a11y-reset').addEventListener('click', function () { st = {}; apply(); });
            function toggle(open) { ap.hidden = !open; ab.setAttribute('aria-expanded', String(open)); }
            ab.addEventListener('click', function (e) { e.stopPropagation(); toggle(ap.hidden); });
            document.addEventListener('click', function (e) { if (!ap.hidden && !ap.contains(e.target)) toggle(false); });
            document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ap.hidden) { toggle(false); ab.focus(); } });
            apply();
        }

        // Animación de aparición al deslizar
        var hdr = document.querySelector('.site-header');
        window.addEventListener('scroll', function () { hdr && hdr.classList.toggle('scrolled', window.scrollY > 8); }, { passive: true });
        if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && root.dataset.motion !== 'reduce') {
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
