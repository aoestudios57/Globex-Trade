(function () {
	document.documentElement.classList.add('js');

	// Header-Schatten beim Scrollen
	var header = document.querySelector('[data-header]');
	var onScroll = function () { header && header.classList.toggle('is-scrolled', window.scrollY > 10); };
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	// Mobiles Menü
	var burger = document.querySelector('[data-burger]');
	var nav = document.getElementById('nav');
	if (burger && nav) {
		var setOpen = function (open) {
			nav.classList.toggle('is-open', open);
			burger.setAttribute('aria-expanded', open ? 'true' : 'false');
			burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
		};
		burger.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
		nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
		document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
	}

	// Einblenden beim Scrollen
	var els = document.querySelectorAll('.reveal');
	if ('IntersectionObserver' in window) {
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (en) {
				if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
			});
		}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
		els.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
	} else {
		els.forEach(function (el) { el.classList.add('is-in'); });
	}
})();
