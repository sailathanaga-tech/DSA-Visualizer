// Home Page
export class HomePage {
  constructor(app) {
    this.app = app;
  }

  render() {
    const content = document.getElementById('contentArea');
    content.innerHTML = `
      <div class="page-container fade-in">
        <section class="hero-section">
          <h1 class="hero-title">Master Data Structures & Algorithms</h1>
          <p class="hero-subtitle">
            Interactive visualizations to help you understand and master every data structure and algorithm
          </p>
          <div class="hero-buttons">
            <button class="btn btn-primary btn-lg" onclick="window.app.router.navigate('sorting', 'bubble')">
              Start Learning
            </button>
            <button class="btn btn-secondary btn-lg" onclick="window.app.router.navigate('arrays', '1d')">
              Explore Structures
            </button>
          </div>
        </section>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value">25+</div>
            <div class="stat-label">Data Structures</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">7</div>
            <div class="stat-label">Sorting Algorithms</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">2</div>
            <div class="stat-label">Search Algorithms</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">∞</div>
            <div class="stat-label">Interactions</div>
          </div>
        </div>

        <h2 class="mb-4" style="font-size: 1.5rem; font-weight: 600; color: var(--text-primary);">Explore Categories</h2>
        <div class="feature-grid">
          <div class="feature-card" onclick="window.app.router.navigate('primitives', 'integer')">
            <div class="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <path d="M4 7h16M4 12h16M4 17h10"/>
              </svg>
            </div>
            <h3 class="feature-title">Primitive Types</h3>
            <p class="feature-description">
              Integer, Float, Character, and Pointer - the building blocks of data.
            </p>
          </div>

          <div class="feature-card" onclick="window.app.router.navigate('arrays', '1d')">
            <div class="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
              </svg>
            </div>
            <h3 class="feature-title">Arrays</h3>
            <p class="feature-description">
              1D, 2D, and Multi-Dimensional arrays with full visualization.
            </p>
          </div>

          <div class="feature-card" onclick="window.app.router.navigate('linear', 'stack')">
            <div class="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>
              </svg>
            </div>
            <h3 class="feature-title">Linear Structures</h3>
            <p class="feature-description">
              Stack, Queues, Deque, and all Linked List variants.
            </p>
          </div>

          <div class="feature-card" onclick="window.app.router.navigate('nonlinear', 'binary-tree')">
            <div class="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <circle cx="12" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/>
                <path d="M12 8v4M9 10l-3 5M15 10l3 5"/>
              </svg>
            </div>
            <h3 class="feature-title">Non-Linear Structures</h3>
            <p class="feature-description">
              Binary Trees, BST, AVL, Heap, and Graph visualizations.
            </p>
          </div>

          <div class="feature-card" onclick="window.app.router.navigate('sorting', 'bubble')">
            <div class="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <path d="M3 6h18M6 12h12M9 18h6"/>
              </svg>
            </div>
            <h3 class="feature-title">Sorting Algorithms</h3>
            <p class="feature-description">
              Bubble, Selection, Insertion, Merge, and Quick Sort animations.
            </p>
          </div>

          <div class="feature-card" onclick="window.app.router.navigate('searching', 'linear-search')">
            <div class="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            <h3 class="feature-title">Search Algorithms</h3>
            <p class="feature-description">
              Linear and Binary Search with step-by-step visualization.
            </p>
          </div>
        </div>

        <div class="card mt-4" style="margin-top: var(--space-8);">
          <h3 style="font-size: 1.125rem; font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-4);">Features</h3>
          <div class="grid-3" style="gap: var(--space-4);">
            <div>
              <h4 style="color: var(--text-primary); margin-bottom: var(--space-2);">Interactive Visualizations</h4>
              <p style="color: var(--text-secondary); font-size: 0.875rem;">Real-time animations for every operation with visual feedback.</p>
            </div>
            <div>
              <h4 style="color: var(--text-primary); margin-bottom: var(--space-2);">Step-by-Step Execution</h4>
              <p style="color: var(--text-secondary); font-size: 0.875rem;">Control speed and step through each operation manually.</p>
            </div>
            <div>
              <h4 style="color: var(--text-primary); margin-bottom: var(--space-2);">Complete Documentation</h4>
              <p style="color: var(--text-secondary); font-size: 0.875rem;">Theory, complexity analysis, and code examples for every topic.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}
