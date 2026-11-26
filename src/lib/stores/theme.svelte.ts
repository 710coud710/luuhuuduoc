export type Theme = 'light' | 'dark';

class ThemeState {
	current = $state<Theme>('light');

	init() {
		if (typeof document === 'undefined') return;
		this.current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
	}

	toggle() {
		const next: Theme = this.current === 'dark' ? 'light' : 'dark';
		this.current = next;
		if (typeof document !== 'undefined') {
			document.documentElement.classList.toggle('dark', next === 'dark');
			try {
				localStorage.setItem('theme', next);
			} catch {
				// ignore storage errors
			}
		}
	}
}

export const theme = new ThemeState();
