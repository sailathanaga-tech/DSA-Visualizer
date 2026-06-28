// Simple Router for SPA Navigation
export class Router {
  constructor() {
    this.state = { page: 'home', section: '' };
    this.listeners = [];
  }

  init() {
    // Load initial state from URL
    const hash = window.location.hash.slice(1);
    if (hash) {
      const [page, section] = hash.split('/');
      this.state = { page: page || 'home', section: section || '' };
    }
  }

  navigate(page, section = '') {
    this.state = { page, section };

    // Update URL
    const hash = section ? `${page}/${section}` : page;
    window.history.pushState({ page, section }, '', `#${hash}`);

    // Notify listeners
    this.notify(page, section);

    // Render page
    if (window.app) {
      window.app.renderPage(page, section);
    }
  }

  getState() {
    return { ...this.state };
  }

  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  notify(page, section) {
    this.listeners.forEach(callback => callback(page, section));
  }
}
