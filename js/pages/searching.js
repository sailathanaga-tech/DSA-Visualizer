// Searching Algorithms Page
export class SearchingPage {
  constructor(app) {
    this.app = app;
    this.currentSection = 'linear-search';
    this.array = [];
    this.history = [];
    this.isRunning = false;
    this.animationSpeed = 300;
  }

  render(section = 'linear-search') {
    this.currentSection = section;
    this.history = [];
    this.array = Array.from({ length: 15 }, (_, i) => i * 7 + Math.floor(Math.random() * 5));
    this.array.sort((a, b) => a - b);
    const content = document.getElementById('contentArea');

    content.innerHTML = `
      <div class="page-container fade-in">
        <header class="page-header">
          <h1 class="page-title">Searching Algorithms</h1>
          <p class="page-description">
            Visual comparison of linear and binary search techniques
          </p>
        </header>

        <div class="tabs mb-4" id="searchingTabs">
          <button class="tab ${section === 'linear-search' ? 'active' : ''}" data-tab="linear-search">Linear Search</button>
          <button class="tab ${section === 'binary-search' ? 'active' : ''}" data-tab="binary-search">Binary Search</button>
        </div>

        <div class="grid-2" id="mainContent">
          <div id="visualizationColumn"></div>
          <div id="infoColumn"></div>
        </div>
      </div>
    `;

    document.querySelectorAll('#searchingTabs .tab').forEach(tab => {
      tab.addEventListener('click', () => {
        if (this.isRunning) return;
        document.querySelectorAll('#searchingTabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.currentSection = tab.dataset.tab;
        this.history = [];
        this.renderSection(this.currentSection);
      });
    });

    this.renderSection(section);
  }

  renderVisualization() {
    return `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title" id="searchAlgoTitle">Search Visualization</h2>
          <span class="badge badge-primary" id="complexityBadge">O(n)</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" id="searchVis" style="min-height: 250px; flex-direction: column; padding: var(--space-4);">
            <div id="searchArrayDisplay" class="array-container" style="flex-wrap: wrap;"></div>
          </div>

          <div class="card mt-4" style="padding: var(--space-3); background: var(--surface-glass);">
            <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: var(--space-4);">
              <div>
                <div style="font-size: 0.7rem; color: var(--text-tertiary);">Comparisons</div>
                <div id="searchComparisons" style="font-family: var(--font-mono); font-size: 1.25rem; font-weight: 600; color: var(--primary-400);">0</div>
              </div>
              <div>
                <div style="font-size: 0.7rem; color: var(--text-tertiary);">Elements Checked</div>
                <div id="elementsChecked" style="font-family: var(--font-mono); font-size: 1.25rem; font-weight: 600; color: var(--secondary-400);">0</div>
              </div>
              <div id="statusDiv">
                <div style="font-size: 0.7rem; color: var(--text-tertiary);">Status</div>
                <div id="searchStatus" style="font-size: 0.875rem; font-weight: 500; color: var(--text-secondary);">Ready</div>
              </div>
            </div>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Search For</label>
              <input type="number" class="input" id="searchTargetInput" value="${this.array[Math.floor(Math.random() * this.array.length)]}">
            </div>
            <button class="btn btn-primary" id="searchBtn">Start Search</button>
            <button class="btn btn-danger" id="stopSearchBtn" disabled>Stop</button>
            <button class="btn btn-secondary" id="resetSearchBtn">Reset</button>
            <button class="btn btn-secondary" id="randomizeSearchBtn">New Array</button>
          </div>

          <div class="controls-panel mt-2">
            <div class="control-group">
              <label class="control-label">Speed</label>
              <input type="range" class="speed-slider" id="searchSpeedSlider" min="50" max="500" value="${500 - this.animationSpeed}">
              <span class="speed-value" id="searchSpeedValue">${this.animationSpeed}ms</span>
            </div>
            <div class="control-group">
              <label class="control-label">Array Size</label>
              <select class="input" id="searchSizeSelect">
                <option value="10">10</option>
                <option value="15" selected>15</option>
                <option value="20">20</option>
                <option value="30">30</option>
              </select>
            </div>
          </div>

          <div class="card mt-4" style="padding: var(--space-3);">
            <h4 style="font-size: 0.875rem; font-weight: 600; margin-bottom: var(--space-2);">Search Progress</h4>
            <div id="searchExplanation" style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-secondary); min-height: 30px;"></div>
          </div>

          <div id="searchHistoryPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;
  }

  renderArray() {
    const display = document.getElementById('searchArrayDisplay');
    if (!display) return;

    display.innerHTML = '';

    this.array.forEach((val, idx) => {
      const el = document.createElement('div');
      el.id = `search-elt-${idx}`;
      el.className = 'array-element';
      el.innerHTML = `
        ${val}
        <span class="array-index">[${idx}]</span>
      `;
      display.appendChild(el);
    });
  }

  highlightElement(idx, className = 'highlighted') {
    const el = document.getElementById(`search-elt-${idx}`);
    if (!el) return;

    if (className === 'highlighted') {
      el.style.background = 'var(--warning-500)';
    } else if (className === 'found') {
      el.style.background = 'var(--success-500)';
    } else if (className === 'range') {
      el.style.background = 'var(--primary-600)';
    } else if (className === 'excluded') {
      el.style.background = 'var(--neutral-600)';
      el.style.opacity = '0.5';
    }
  }

  resetArrayColors() {
    this.array.forEach((_, idx) => {
      const el = document.getElementById(`search-elt-${idx}`);
      if (el) {
        el.style.background = 'var(--gradient-primary)';
        el.style.opacity = '1';
      }
    });
  }

  updateStats(comparisons, checked) {
    document.getElementById('searchComparisons').textContent = comparisons;
    document.getElementById('elementsChecked').textContent = checked;
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  addHistory(action, details) {
    this.history.unshift({ action, details, time: new Date() });
    this.renderHistory();
  }

  renderHistory() {
    const panel = document.getElementById('searchHistoryPanel');
    if (!panel) return;

    if (this.history.length === 0) {
      panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center; padding: var(--space-4);">No operations yet</div>';
      return;
    }

    panel.innerHTML = this.history.slice(0, 10).map(item => `
      <div class="history-item">
        <div class="history-icon ${item.action.toLowerCase().includes('found') ? 'insert' : 'search'}">${item.action[0]}</div>
        <div class="history-content">
          <div class="history-action">${item.action}</div>
          <div class="history-details">${item.details}</div>
        </div>
      </div>
    `).join('');
  }

  // ===== LINEAR SEARCH =====
  async runLinearSearch() {
    this.isRunning = true;
    document.getElementById('searchBtn').disabled = true;
    document.getElementById('stopSearchBtn').disabled = false;
    document.getElementById('searchStatus').textContent = 'Searching...';
    document.getElementById('searchStatus').style.color = 'var(--primary-400)';

    const target = parseInt(document.getElementById('searchTargetInput').value);
    let comparisons = 0;
    let checked = 0;

    document.getElementById('searchExplanation').textContent = `Target: ${target}. Checking each element sequentially...`;

    for (let i = 0; i < this.array.length; i++) {
      if (!this.isRunning) {
        this.addHistory('Stopped', 'Search interrupted');
        return;
      }

      this.highlightElement(i, 'highlighted');
      comparisons++;
      checked++;
      this.updateStats(comparisons, checked);
      document.getElementById('searchExplanation').textContent = `Checking index ${i}: arr[${i}] = ${this.array[i]} vs target ${target}`;
      await this.delay(this.animationSpeed);

      if (this.array[i] === target) {
        this.highlightElement(i, 'found');
        document.getElementById('searchStatus').textContent = 'Found!';
        document.getElementById('searchStatus').style.color = 'var(--success-500)';
        document.getElementById('searchExplanation').textContent = `Found ${target} at index ${i}!`;
        this.addHistory('Found', `Target ${target} found at index ${i}. Comparisons: ${comparisons}`);
        this.completeSearch();
        return;
      }

      this.resetArrayColors();
    }

    document.getElementById('searchStatus').textContent = 'Not Found';
    document.getElementById('searchStatus').style.color = 'var(--error-500)';
    document.getElementById('searchExplanation').textContent = `Target ${target} not in array!`;
    this.addHistory('Not Found', `Target ${target} not found. Total comparisons: ${comparisons}`);
    this.completeSearch();
  }

  // ===== BINARY SEARCH =====
  async runBinarySearch() {
    this.isRunning = true;
    document.getElementById('searchBtn').disabled = true;
    document.getElementById('stopSearchBtn').disabled = false;
    document.getElementById('searchStatus').textContent = 'Searching...';
    document.getElementById('searchStatus').style.color = 'var(--primary-400)';

    const target = parseInt(document.getElementById('searchTargetInput').value);
    let comparisons = 0;
    let checked = 0;

    let left = 0;
    let right = this.array.length - 1;

    document.getElementById('searchExplanation').textContent = `Target: ${target}. Array is sorted. Using binary search (divide & conquer)...`;

    // Reset all colors
    this.array.forEach((_, idx) => {
      this.highlightElement(idx, 'range');
    });

    while (left <= right) {
      if (!this.isRunning) {
        this.addHistory('Stopped', 'Search interrupted');
        return;
      }

      const mid = Math.floor((left + right) / 2);

      // Show current range
      for (let i = left; i <= right; i++) {
        if (i === mid) {
          this.highlightElement(i, 'highlighted');
        } else {
          this.highlightElement(i, 'range');
        }
      }

      // Mark excluded elements
      for (let i = 0; i < left; i++) {
        this.highlightElement(i, 'excluded');
      }
      for (let i = right + 1; i < this.array.length; i++) {
        this.highlightElement(i, 'excluded');
      }

      comparisons++;
      checked++;
      this.updateStats(comparisons, checked);

      document.getElementById('searchExplanation').textContent =
        `Checking midpoint: arr[${mid}] = ${this.array[mid]} vs target ${target} (range: ${left}-${right})`;

      await this.delay(this.animationSpeed);

      if (this.array[mid] === target) {
        this.resetArrayColors();
        this.highlightElement(mid, 'found');
        document.getElementById('searchStatus').textContent = 'Found!';
        document.getElementById('searchStatus').style.color = 'var(--success-500)';
        document.getElementById('searchExplanation').textContent = `Found ${target} at index ${mid}!`;
        this.addHistory('Found', `Target ${target} found at index ${mid}. Comparisons: ${comparisons}`);
        this.completeSearch();
        return;
      }

      if (this.array[mid] < target) {
        document.getElementById('searchExplanation').textContent =
          `${this.array[mid]} < ${target}, searching right half...`;
        left = mid + 1;
      } else {
        document.getElementById('searchExplanation').textContent =
          `${this.array[mid]} > ${target}, searching left half...`;
        right = mid - 1;
      }

      await this.delay(this.animationSpeed / 2);
    }

    this.resetArrayColors();
    document.getElementById('searchStatus').textContent = 'Not Found';
    document.getElementById('searchStatus').style.color = 'var(--error-500)';
    document.getElementById('searchExplanation').textContent = `Target ${target} not in array!`;
    this.addHistory('Not Found', `Target ${target} not found. Comparisons: ${comparisons}`);
    this.completeSearch();
  }

  completeSearch() {
    this.isRunning = false;
    document.getElementById('searchBtn').disabled = false;
    document.getElementById('stopSearchBtn').disabled = true;
  }

  stopSearch() {
    this.isRunning = false;
    document.getElementById('searchBtn').disabled = false;
    document.getElementById('stopSearchBtn').disabled = true;
    document.getElementById('searchStatus').textContent = 'Stopped';
    document.getElementById('searchStatus').style.color = 'var(--warning-500)';
    this.resetArrayColors();
  }

  setupEventListeners() {
    document.getElementById('searchBtn').addEventListener('click', () => {
      if (this.isRunning) return;

      this.resetArrayColors();
      this.updateStats(0, 0);

      if (this.currentSection === 'linear-search') {
        this.runLinearSearch();
      } else {
        this.runBinarySearch();
      }
    });

    document.getElementById('stopSearchBtn').addEventListener('click', () => this.stopSearch());

    document.getElementById('resetSearchBtn').addEventListener('click', () => {
      this.stopSearch();
      this.resetArrayColors();
      this.updateStats(0, 0);
      document.getElementById('searchStatus').textContent = 'Ready';
      document.getElementById('searchStatus').style.color = 'var(--text-secondary)';
      document.getElementById('searchExplanation').textContent = '';
      this.history = [];
      this.renderHistory();
    });

    document.getElementById('randomizeSearchBtn').addEventListener('click', () => {
      if (this.isRunning) return;
      const size = parseInt(document.getElementById('searchSizeSelect').value);
      this.array = Array.from({ length: size }, (_, i) => i * 7 + Math.floor(Math.random() * 5));
      this.array.sort((a, b) => a - b);
      this.renderArray();
      document.getElementById('searchTargetInput').value = this.array[Math.floor(Math.random() * (this.array.length - 1))];
      this.updateStats(0, 0);
      document.getElementById('searchStatus').textContent = 'Ready';
      document.getElementById('searchExplanation').textContent = 'New array generated (sorted)';
      this.addHistory('Reset', 'Generated new sorted array');
    });

    document.getElementById('searchSizeSelect').addEventListener('change', () => {
      if (this.isRunning) return;
      const size = parseInt(document.getElementById('searchSizeSelect').value);
      this.array = Array.from({ length: size }, (_, i) => i * 7 + Math.floor(Math.random() * 5));
      this.array.sort((a, b) => a - b);
      this.renderArray();
      document.getElementById('searchTargetInput').value = this.array[Math.floor(Math.random() * (this.array.length - 1))];
    });

    document.getElementById('searchSpeedSlider').addEventListener('input', (e) => {
      this.animationSpeed = 500 - parseInt(e.target.value);
      document.getElementById('searchSpeedValue').textContent = `${this.animationSpeed}ms`;
    });
  }

  renderSection(section) {
    const visCol = document.getElementById('visualizationColumn');
    const infoCol = document.getElementById('infoColumn');

    visCol.innerHTML = this.renderVisualization();

    if (section === 'linear-search') {
      document.getElementById('searchAlgoTitle').textContent = 'Linear Search Visualization';
      document.getElementById('complexityBadge').textContent = 'O(n)';
    } else {
      document.getElementById('searchAlgoTitle').textContent = 'Binary Search Visualization';
      document.getElementById('complexityBadge').textContent = 'O(log n)';
      document.getElementById('complexityBadge').classList.remove('badge-primary');
      document.getElementById('complexityBadge').classList.add('badge-success');
    }

    this.renderArray();
    this.renderHistory();
    this.setupEventListeners();

    infoCol.innerHTML = this.getInfoPanel(section);
  }

  getInfoPanel(section) {
    if (section === 'linear-search') {
      return `
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Linear Search</h2>
          </div>
          <div class="card-content">
            <div class="theory-section">
              <h4 class="theory-title">Description</h4>
              <p class="theory-content">Linear Search sequentially checks each element of the array until a match is found or the entire array has been searched.</p>
            </div>

            <div class="theory-section">
              <h4 class="theory-title">Complexity Analysis</h4>
              <div class="complexity-grid">
                <div class="complexity-item">
                  <div class="complexity-label">Best Case</div>
                  <div class="complexity-value">O(1)</div>
                </div>
                <div class="complexity-item">
                  <div class="complexity-label">Average</div>
                  <div class="complexity-value">O(n)</div>
                </div>
                <div class="complexity-item">
                  <div class="complexity-label">Worst Case</div>
                  <div class="complexity-value">O(n)</div>
                </div>
                <div class="complexity-item">
                  <div class="complexity-label">Space</div>
                  <div class="complexity-value">O(1)</div>
                </div>
              </div>
            </div>

            <div class="theory-section">
              <h4 class="theory-title">How It Works</h4>
              <ol style="padding-left: var(--space-5); color: var(--text-secondary); font-size: 0.875rem;">
                <li style="margin-bottom: var(--space-1);">Start from the first element (index 0)</li>
                <li style="margin-bottom: var(--space-1);">Compare current element with target</li>
                <li style="margin-bottom: var(--space-1);">If match found, return index</li>
                <li style="margin-bottom: var(--space-1);">If not, move to next element</li>
                <li style="margin-bottom: var(--space-1);">Repeat until end of array</li>
                <li>If no match found, return "not found"</li>
              </ol>
            </div>

            <div class="theory-section">
              <h4 class="theory-title">When to Use</h4>
              <ul class="list-disc">
                <li>Unsorted arrays</li>
                <li>Small datasets</li>
                <li>Single search operation</li>
                <li>When data structure is unknown</li>
                <li>Linked lists (only option)</li>
              </ul>
            </div>

            <div class="theory-section">
              <h4 class="theory-title" style="color: var(--success-500);">Advantages</h4>
              <ul class="list-disc">
                <li>Works on unsorted data</li>
                <li>Simple to implement</li>
                <li>No preprocessing required</li>
                <li>Works on any data structure</li>
              </ul>
            </div>

            <div class="theory-section">
              <h4 class="theory-title" style="color: var(--error-500);">Disadvantages</h4>
              <ul class="list-disc">
                <li>Slow for large datasets O(n)</li>
                <li>Not efficient for repeated searches</li>
                <li>Should not be used when binary search is possible</li>
              </ul>
            </div>
          </div>
        </div>
      `;
    } else {
      return `
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Binary Search</h2>
          </div>
          <div class="card-content">
            <div class="theory-section">
              <h4 class="theory-title">Description</h4>
              <p class="theory-content">Binary Search efficiently finds an element in a sorted array by repeatedly dividing the search interval in half.</p>
            </div>

            <div class="theory-section">
              <h4 class="theory-title">Complexity Analysis</h4>
              <div class="complexity-grid">
                <div class="complexity-item">
                  <div class="complexity-label">Best Case</div>
                  <div class="complexity-value">O(1)</div>
                </div>
                <div class="complexity-item">
                  <div class="complexity-label">Average</div>
                  <div class="complexity-value">O(log n)</div>
                </div>
                <div class="complexity-item">
                  <div class="complexity-label">Worst Case</div>
                  <div class="complexity-value">O(log n)</div>
                </div>
                <div class="complexity-item">
                  <div class="complexity-label">Space</div>
                  <div class="complexity-value">O(1)</div>
                </div>
              </div>
            </div>

            <div class="theory-section">
              <h4 class="theory-title">How It Works</h4>
              <ol style="padding-left: var(--space-5); color: var(--text-secondary); font-size: 0.875rem;">
                <li style="margin-bottom: var(--space-1);">Array must be sorted</li>
                <li style="margin-bottom: var(--space-1);">Find the middle element</li>
                <li style="margin-bottom: var(--space-1);">If middle equals target, return index</li>
                <li style="margin-bottom: var(--space-1);">If target < middle, search left half</li>
                <li style="margin-bottom: var(--space-1);">If target > middle, search right half</li>
                <li>Repeat until found or range exhausted</li>
              </ol>
            </div>

            <div class="theory-section">
              <h4 class="theory-title">Key Concept</h4>
              <p class="theory-content" style="background: var(--surface-glass); padding: var(--space-3); border-radius: var(--radius-md);">
                Each comparison eliminates half of the remaining elements. For an array of 1000 elements, binary search needs at most 10 comparisons (2^10 = 1024), while linear search could need up to 1000.
              </p>
            </div>

            <div class="theory-section">
              <h4 class="theory-title">When to Use</h4>
              <ul class="list-disc">
                <li>Sorted arrays only</li>
                <li>Large datasets</li>
                <li>Repeated searches</li>
                <li>Memory-efficient searching</li>
                <li>When preprocessing cost can be amortized</li>
              </ul>
            </div>

            <div class="theory-section">
              <h4 class="theory-title" style="color: var(--success-500);">Advantages</h4>
              <ul class="list-disc">
                <li>Very efficient O(log n)</li>
                <li>Scales well for large data</li>
                <li>In-place (O(1) space)</li>
                <li>Works with random access structures</li>
              </ul>
            </div>

            <div class="theory-section">
              <h4 class="theory-title" style="color: var(--error-500);">Disadvantages</h4>
              <ul class="list-disc">
                <li>Requires sorted array</li>
                <li>Doesn't work with linked lists</li>
                <li>Overhead for one-time searches on small data</li>
                <li>More complex than linear search</li>
              </ul>
            </div>
          </div>
        </div>
      `;
    }
  }
}
