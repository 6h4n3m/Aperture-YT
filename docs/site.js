(() => {
	const STORAGE_KEY = 'aperture-docs-theme';
	const html = document.documentElement;
	const media = window.matchMedia('(prefers-color-scheme: light)');
	const themeBtn = document.getElementById('theme-toggle');
	const themeLabel = document.getElementById('theme-label');

	function getSavedMode() {
		try {
			const v = localStorage.getItem(STORAGE_KEY);
			if (v === 'dark' || v === 'light' || v === 'system') return v;
		} catch {
			// Ignore storage failures in restricted contexts
		}
		return 'system';
	}

	function applyTheme(mode) {
		const effective = mode === 'system' ? (media.matches ? 'light' : 'dark') : mode;
		html.dataset.theme = effective;
		html.dataset.themeMode = mode;
		if (themeLabel) {
			themeLabel.textContent = mode === 'system' ? 'System' : mode === 'dark' ? 'Dark' : 'Light';
		}
	}

	let currentMode = getSavedMode();
	applyTheme(currentMode);

	media.addEventListener('change', () => {
		if (currentMode === 'system') applyTheme('system');
	});

	if (themeBtn) {
		themeBtn.addEventListener('click', () => {
			currentMode = currentMode === 'system' ? 'dark' : currentMode === 'dark' ? 'light' : 'system';
			try {
				localStorage.setItem(STORAGE_KEY, currentMode);
			} catch {
				// Ignore storage failures
			}
			applyTheme(currentMode);
		});
	}

	// Hero Dark / Light preview switcher
	const heroImg = document.getElementById('hero-preview-img');
	const heroCaption = document.getElementById('hero-preview-caption');
	const previewBtns = Array.from(document.querySelectorAll('[data-hero-src]'));

	for (const btn of previewBtns) {
		btn.addEventListener('click', () => {
			const src = btn.getAttribute('data-hero-src');
			const alt = btn.getAttribute('data-hero-alt') || '';
			const caption = btn.getAttribute('data-hero-caption') || '';
			if (heroImg && src) {
				heroImg.src = src;
				heroImg.alt = alt;
			}
			if (heroCaption) heroCaption.textContent = caption;
			for (const b of previewBtns) {
				b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
			}
		});
	}

	// Screenshot Lightbox
	const lightbox = document.getElementById('lightbox');
	const lbImg = document.getElementById('lightbox-img');
	const lbCaption = document.getElementById('lightbox-caption');
	const lbPrev = document.getElementById('lightbox-prev');
	const lbNext = document.getElementById('lightbox-next');
	const lbClose = document.getElementById('lightbox-close');
	const galleryItems = Array.from(document.querySelectorAll('[data-lightbox-src]')).map((el) => ({
		el,
		src: el.getAttribute('data-lightbox-src') || '',
		title: el.getAttribute('data-lightbox-title') || '',
	}));
	let activeIndex = -1;

	function openLightbox(index) {
		if (!lightbox || !lbImg || galleryItems.length === 0) return;
		activeIndex = (index + galleryItems.length) % galleryItems.length;
		const item = galleryItems[activeIndex];
		lbImg.src = item.src;
		lbImg.alt = item.title;
		if (lbCaption) lbCaption.textContent = `${item.title} (${activeIndex + 1} / ${galleryItems.length})`;
		lightbox.classList.add('open');
		lightbox.setAttribute('aria-hidden', 'false');
		document.body.style.overflow = 'hidden';
	}

	function closeLightbox() {
		if (!lightbox) return;
		lightbox.classList.remove('open');
		lightbox.setAttribute('aria-hidden', 'true');
		document.body.style.overflow = '';
		activeIndex = -1;
	}

	galleryItems.forEach((item, idx) => {
		item.el.addEventListener('click', () => openLightbox(idx));
	});

	if (heroImg) {
		heroImg.addEventListener('click', () => {
			const currentSrc = heroImg.getAttribute('src') || '';
			const found = galleryItems.findIndex((g) => g.src === currentSrc);
			openLightbox(found >= 0 ? found : 0);
		});
	}

	if (lbPrev) lbPrev.addEventListener('click', () => openLightbox(activeIndex - 1));
	if (lbNext) lbNext.addEventListener('click', () => openLightbox(activeIndex + 1));
	if (lbClose) lbClose.addEventListener('click', closeLightbox);
	if (lightbox) {
		lightbox.addEventListener('click', (e) => {
			if (e.target === lightbox) closeLightbox();
		});
	}

	document.addEventListener('keydown', (e) => {
		if (activeIndex < 0) return;
		if (e.key === 'Escape') closeLightbox();
		else if (e.key === 'ArrowLeft') openLightbox(activeIndex - 1);
		else if (e.key === 'ArrowRight') openLightbox(activeIndex + 1);
	});

	// Copy buttons for CLI commands
	for (const btn of document.querySelectorAll('[data-copy-target]')) {
		btn.addEventListener('click', async () => {
			const targetId = btn.getAttribute('data-copy-target');
			const pre = targetId ? document.getElementById(targetId) : null;
			if (!pre) return;
			const orig = btn.textContent;
			try {
				await navigator.clipboard.writeText(pre.textContent || '');
				btn.textContent = 'Copied';
				window.setTimeout(() => {
					btn.textContent = orig;
				}, 1600);
			} catch {
				btn.textContent = 'Failed';
				window.setTimeout(() => {
					btn.textContent = orig;
				}, 1600);
			}
		});
	}
})();
