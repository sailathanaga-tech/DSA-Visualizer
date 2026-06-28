// Main Application Class
import { Router } from './router.js';
import { ThemeManager } from './theme.js';
import { HomePage } from './pages/home.js';
import { PrimitivesPage } from './pages/primitives.js';
import { ArraysPage } from './pages/arrays.js';
import { LinearPage } from './pages/linear.js';
import { NonLinearPage } from './pages/nonlinear.js';
import { SortingPage } from './pages/sorting.js';
import { SearchingPage } from './pages/searching.js';

export class App {
  constructor() {
    this.router = null;
    this.themeManager = null;
    this.pages = {};
    this.sidebar = null;
    this.contentArea = null;
    this.searchInput = null;
  }

  init() {
    // Initialize theme manager
    this.themeManager = new ThemeManager();
    this.themeManager.init();

    // Initialize router
    this.router = new Router();
    this.router.init();

    // Initialize pages
    this.initPages();

    // Setup UI event listeners
    this.setupEventListeners();

    // Render initial page
    this.router.navigate('home', '');
  }

  initPages() {
    this.pages = {
      'home': new HomePage(this),
      'primitives': new PrimitivesPage(this),
      'arrays': new ArraysPage(this),
      'linear': new LinearPage(this),
      'nonlinear': new NonLinearPage(this),
      'sorting': new SortingPage(this),
      'searching': new SearchingPage(this)
    };
  }

  setupEventListeners() {
    // Sidebar navigation
    this.sidebar = document.getElementById('sidebar');
    this.contentArea = document.getElementById('contentArea');
    this.searchInput = document.getElementById('searchInput');

    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');

    sidebarToggle?.addEventListener('click', () => this.toggleSidebar());
    mobileMenuBtn?.addEventListener('click', () => this.toggleMobileSidebar());

    // Navigation links
    document.querySelectorAll('.nav-list a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        const section = link.dataset.section;
        this.router.navigate(page, section);
        this.setActiveNavLink(link);

        // Close mobile sidebar
        if (window.innerWidth <= 768) {
          this.sidebar.classList.remove('open');
        }
      });
    });

    // Search functionality
    this.searchInput?.addEventListener('input', (e) => {
      this.filterNavItems(e.target.value);
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Ctrl/Cmd + K for search focus
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        this.searchInput?.focus();
      }

      // Escape to close search/mobile menu
      if (e.key === 'Escape') {
        this.searchInput?.blur();
        this.sidebar?.classList.remove('open');
      }
    });

    // Handle browser back/forward
    window.addEventListener('popstate', () => {
      const { page, section } = this.router.getState();
      this.renderPage(page, section);
    });
  }

  toggleSidebar() {
    this.sidebar.classList.toggle('collapsed');
  }

  toggleMobileSidebar() {
    this.sidebar.classList.toggle('open');
  }

  setActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-list a').forEach(link => {
      link.classList.remove('active');
    });
    activeLink?.classList.add('active');
  }

  filterNavItems(query) {
    const normalizedQuery = query.toLowerCase().trim();
    const navItems = document.querySelectorAll('.nav-list li');

    navItems.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (normalizedQuery === '' || text.includes(normalizedQuery)) {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });

    // Hide empty sections
    document.querySelectorAll('.nav-section').forEach(section => {
      const visibleItems = section.querySelectorAll('.nav-list li[style=""], .nav-list li:not([style])');
      section.style.display = visibleItems.length > 0 ? '' : 'none';
    });
  }

  renderPage(page, section) {
    // Update breadcrumb
    this.updateBreadcrumb(page, section);

    // Get page instance
    const pageInstance = this.pages[page] || this.pages['home'];

    // Render content
    if (pageInstance) {
      pageInstance.render(section);
    }
  }

  updateBreadcrumb(page, section) {
    const breadcrumb = document.getElementById('breadcrumb');
    if (!breadcrumb) return;

    const pageNames = {
      'home': 'Home',
      'primitives': 'Primitives',
      'arrays': 'Arrays',
      'linear': 'Linear Structures',
      'nonlinear': 'Non-Linear Structures',
      'sorting': 'Sorting',
      'searching': 'Searching'
    };

    const sectionNames = {
      'integer': 'Integer', 'float': 'Float', 'character': 'Character',
      '1d': '1D Array', '2d': '2D Array', 'multi': 'Multi-Dimensional',
      'stack': 'Stack', 'queue': 'Simple Queue', 'circular-queue': 'Circular Queue',
      'priority-queue': 'Priority Queue', 'deque': 'Deque',
      'singly-linked': 'Singly Linked List', 'doubly-linked': 'Doubly Linked List',
      'circular-linked': 'Circular Linked List',
      'binary-tree': 'Binary Tree', 'bst': 'Binary Search Tree', 'avl': 'AVL Tree', 'heap': 'Heap Tree',
      'graph-directed': 'Directed Graph', 'graph-undirected': 'Undirected Graph', 'graph-weighted': 'Weighted Graph',
      'bubble': 'Bubble Sort', 'selection': 'Selection Sort', 'insertion': 'Insertion Sort',
      'merge': 'Merge Sort', 'quick': 'Quick Sort',
      'linear-search': 'Linear Search', 'binary-search': 'Binary Search'
    };

    const crumbs = [
      { label: 'Home', page: 'home', section: '' }
    ];

    if (page && page !== 'home') {
      crumbs.push({ label: pageNames[page] || page, page, section: '' });
    }

    if (section) {
      crumbs.push({ label: sectionNames[section] || section, page, section, active: true });
    }

    let html = crumbs.map((crumb, index) => {
      const isLast = index === crumbs.length - 1;
      if (isLast) {
        return `<span class="breadcrumb-item ${crumb.active ? 'active' : ''}">${crumb.label}</span>`;
      }
      return `<span class="breadcrumb-item"><a href="#" data-page="${crumb.page}" data-section="${crumb.section}">${crumb.label}</a></span>`;
    }).join('<span class="breadcrumb-separator">/</span>');

    breadcrumb.innerHTML = html;

    // Add click handlers to breadcrumb links
    breadcrumb.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        const section = link.dataset.section;
        this.router.navigate(page, section);
      });
    });
  }

  showNotification(message, type = 'info') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `
      <svg class="alert-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        ${type === 'success' ? '<path d="M22 11.08V12a10 10 0 1 1-10.83-9.91"/><path d="m9 11 3 3L22 4"/>' :
          type === 'error' ? '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>' :
            type === 'warning' ? '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>' :
              '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'}
      </svg>
      <span class="alert-message">${message}</span>
    `;

    this.contentArea.insertBefore(alert, this.contentArea.firstChild);

    setTimeout(() => {
      alert.remove();
    }, 3000);
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new App();
  window.app.init();
});
