(function () {
	const root = document.documentElement;
	const storageKey = 'feresr-theme';
	const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
	const isValidTheme = (theme) => theme === 'light' || theme === 'dark';
	let savedTheme = null;

	try {
		savedTheme = window.localStorage.getItem(storageKey);
	} catch (error) {
		console.warn('Unable to read the saved theme preference.', error);
	}

	let hasSavedTheme = isValidTheme(savedTheme);
	let toggleButton = null;
	let toggleIcon = null;

	const syncToggle = (theme) => {
		if (!toggleButton || !toggleIcon)
			return;

		const isDark = theme === 'dark';
		const label = `Switch to ${isDark ? 'light' : 'dark'} mode`;

		toggleButton.setAttribute('aria-label', label);
		toggleButton.setAttribute('aria-pressed', String(isDark));
		toggleButton.title = label;
		toggleIcon.classList.toggle('fa-sun', isDark);
		toggleIcon.classList.toggle('fa-moon', !isDark);
	};

	const applyTheme = (theme) => {
		root.dataset.theme = theme;
		syncToggle(theme);
		window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
	};

	applyTheme(hasSavedTheme ? savedTheme : (systemTheme.matches ? 'dark' : 'light'));

	const initializeToggle = () => {
		toggleButton = document.querySelector('[data-theme-toggle]');
		if (!toggleButton)
			return;

		toggleIcon = toggleButton.querySelector('i');
		syncToggle(root.dataset.theme);
		toggleButton.hidden = false;

		toggleButton.addEventListener('click', () => {
			const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
			hasSavedTheme = true;
			applyTheme(nextTheme);

			try {
				window.localStorage.setItem(storageKey, nextTheme);
			} catch (error) {
				console.warn('Unable to save the theme preference.', error);
			}
		});
	};

	if (document.readyState === 'loading')
		document.addEventListener('DOMContentLoaded', initializeToggle, { once: true });
	else
		initializeToggle();

	if (systemTheme.addEventListener) {
		systemTheme.addEventListener('change', (event) => {
			if (!hasSavedTheme)
				applyTheme(event.matches ? 'dark' : 'light');
		});
	}
})();
