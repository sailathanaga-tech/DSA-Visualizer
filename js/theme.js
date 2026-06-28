// Theme Manager for Dark/Light Mode
export class ThemeManager {
  constructor() {
    this.theme = 'dark';
    this.toggle = null;
  }

  init() {
    // Get saved theme or default to dark
    const savedTheme = localStorage.getItem('dsa-theme') || 'dark';
    this.setTheme(savedTheme);

    // Setup toggle button
    this.toggle = document.getElementById('themeToggle');
    this.toggle?.addEventListener('click', () => this.toggleTheme());
  }

  setTheme(theme) {
    this.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dsa-theme', theme);
  }

  toggleTheme() {
    const newTheme = this.theme === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
  }

  getTheme() {
    return this.theme;
  }

  isDark() {
    return this.theme === 'dark';
  }
}
