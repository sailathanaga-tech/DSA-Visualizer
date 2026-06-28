// Sorting Algorithms Page
export class SortingPage {
  constructor(app) {
    this.app = app;
    this.currentSection = 'bubble';
    this.array = [];
    this.isRunning = false;
    this.animationSpeed = 100;
    this.history = [];
  }

  render(section = 'bubble') {
    this.currentSection = section;
    this.history = [];
    this.array = Array.from({ length: 15 }, () => Math.floor(Math.random() * 100));
    const content = document.getElementById('contentArea');

    content.innerHTML = `
      <div class="page-container fade-in">
        <header class="page-header">
          <h1 class="page-title">Sorting Algorithms</h1>
          <p class="page-description">
            Visual and interactive sorting algorithm comparisons
          </p>
        </header>

        <div class="tabs mb-4" id="sortingTabs">
          <button class="tab ${section === 'bubble' ? 'active' : ''}" data-tab="bubble">Bubble Sort</button>
          <button class="tab ${section === 'selection' ? 'active' : ''}" data-tab="selection">Selection Sort</button>
          <button class="tab ${section === 'insertion' ? 'active' : ''}" data-tab="insertion">Insertion Sort</button>
          <button class="tab ${section === 'merge' ? 'active' : ''}" data-tab="merge">Merge Sort</button>
          <button class="tab ${section === 'quick' ? 'active' : ''}" data-tab="quick">Quick Sort</button>
        </div>

        <div class="grid-2" id="mainContent">
          <div id="visualizationColumn"></div>
          <div id="infoColumn"></div>
        </div>
      </div>
    `;

    document.querySelectorAll('#sortingTabs .tab').forEach(tab => {
      tab.addEventListener('click', () => {
        if (this.isRunning) return;
        document.querySelectorAll('#sortingTabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.currentSection = tab.dataset.tab;
        this.history = [];
        this.array = Array.from({ length: 15 }, () => Math.floor(Math.random() * 100));
        this.renderSection(this.currentSection);
      });
    });

    this.renderSection(section);
  }

  renderVisualization() {
    return `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title" id="algoTitle">Sorting Visualization</h2>
          <div class="badge badge-primary" id="complexityBadge">O(n²)</div>
        </div>
        <div class="card-content">
          <div class="visualization-container" id="sortVis" style="min-height: 300px; flex-direction: row; align-items: flex-end; padding: var(--space-4);">
            <div id="barsContainer" style="display: flex; align-items: flex-end; gap: 4px; height: 250px;"></div>
          </div>

          <div class="card mt-4" style="padding: var(--space-3); background: var(--surface-glass);">
            <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: var(--space-4);">
              <div>
                <div style="font-size: 0.7rem; color: var(--text-tertiary);">Comparisons</div>
                <div id="comparisons" style="font-family: var(--font-mono); font-size: 1.25rem; font-weight: 600; color: var(--primary-400);">0</div>
              </div>
              <div>
                <div style="font-size: 0.7rem; color: var(--text-tertiary);">Swaps</div>
                <div id="swaps" style="font-family: var(--font-mono); font-size: 1.25rem; font-weight: 600; color: var(--secondary-400);">0</div>
              </div>
              <div>
                <div style="font-size: 0.7rem; color: var(--text-tertiary);">Array Accesses</div>
                <div id="arrayAccesses" style="font-family: var(--font-mono); font-size: 1.25rem; font-weight: 600; color: var(--accent-500);">0</div>
              </div>
              <div id="statusDiv">
                <div style="font-size: 0.7rem; color: var(--text-tertiary);">Status</div>
                <div id="status" style="font-size: 0.875rem; font-weight: 500; color: var(--text-secondary);">Ready</div>
              </div>
            </div>
          </div>

          <div class="controls-panel mt-4">
            <button class="btn btn-primary" id="sortBtn">Start Sorting</button>
            <button class="btn btn-danger" id="stopBtn" disabled>Stop</button>
            <button class="btn btn-secondary" id="stepBtn">Step</button>
            <button class="btn btn-secondary" id="resetBtn">Reset</button>
            <button class="btn btn-secondary" id="randomizeBtn">Randomize</button>
          </div>

          <div class="controls-panel mt-2">
            <div class="control-group">
              <label class="control-label">Speed</label>
              <input type="range" class="speed-slider" id="speedSlider" min="10" max="500" value="${500 - this.animationSpeed}">
              <span class="speed-value" id="speedValue">${this.animationSpeed}ms</span>
            </div>
            <div class="control-group">
              <label class="control-label">Size</label>
              <select class="input" id="sizeSelect">
                <option value="10">10</option>
                <option value="15" selected>15</option>
                <option value="20">20</option>
                <option value="30">30</option>
                <option value="50">50</option>
              </select>
            </div>
          </div>

          <div class="card mt-4" style="padding: var(--space-3);">
            <h4 style="font-size: 0.875rem; font-weight: 600; margin-bottom: var(--space-2);">Current Step</h4>
            <div id="stepExplanation" style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-secondary); min-height: 30px;"></div>
          </div>

          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;
  }

  renderBars() {
    const container = document.getElementById('barsContainer');
    if (!container) return;

    const maxVal = Math.max(...this.array);
    container.innerHTML = '';

    const maxBarWidth = Math.min(50, (container.parentElement.clientWidth - 200) / this.array.length - 4);

    this.array.forEach((val, idx) => {
      const height = (val / maxVal) * 230;
      const bar = document.createElement('div');
      bar.id = `bar-${idx}`;
      bar.style.cssText = `
        width: ${maxBarWidth}px;
        height: ${height}px;
        background: var(--gradient-primary);
        border-radius: var(--radius-sm) var(--radius-sm) 0 0;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;
        transition: height 0.1s ease, background 0.1s ease;
        position: relative;
      `;

      bar.innerHTML = `
        <span style="position: absolute; bottom: ${height + 5}px; font-size: 0.6rem; color: var(--text-tertiary);">${idx}</span>
        <span style="font-size: 0.65rem; color: white; padding-bottom: 2px; font-weight: 600;">${val}</span>
      `;

      container.appendChild(bar);
    });
  }

  highlightBars(indices, className = 'comparing') {
    indices.forEach(idx => {
      const bar = document.getElementById(`bar-${idx}`);
      if (bar) {
        if (className === 'comparing') bar.style.background = 'var(--warning-500)';
        else if (className === 'sorted') bar.style.background = 'var(--success-500)';
        else if (className === 'pivot') bar.style.background = 'var(--accent-500)';
        else if (className === 'swapping') bar.style.background = 'var(--error-500)';
      }
    });
  }

  resetBarColors() {
    this.array.forEach((_, idx) => {
      const bar = document.getElementById(`bar-${idx}`);
      if (bar) bar.style.background = 'var(--gradient-primary)';
    });
  }

  updateStats(comparisons, swaps, accesses) {
    document.getElementById('comparisons').textContent = comparisons;
    document.getElementById('swaps').textContent = swaps;
    document.getElementById('arrayAccesses').textContent = accesses;
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  addHistory = (action, details) => {
    this.history.unshift({ action, details, time: new Date() });
    this.renderHistory();
  }

  renderHistory() {
    const panel = document.getElementById('historyPanel');
    if (!panel) return;

    if (this.history.length === 0) {
      panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center; padding: var(--space-4);">No operations yet</div>';
      return;
    }

    panel.innerHTML = this.history.slice(0, 15).map(item => `
      <div class="history-item">
        <div class="history-icon ${item.action.toLowerCase().includes('swap') ? 'update' : 'insert'}">${item.action[0]}</div>
        <div class="history-content">
          <div class="history-action">${item.action}</div>
          <div class="history-details">${item.details}</div>
        </div>
      </div>
    `).join('');
  }

  // ===== BUBBLE SORT =====
  async runBubbleSort() {
    this.isRunning = true;
    document.getElementById('sortBtn').disabled = true;
    document.getElementById('stopBtn').disabled = false;
    document.getElementById('status').textContent = 'Running...';

    let comparisons = 0, swaps = 0, accesses = 0;
    const n = this.array.length;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!this.isRunning) return;

        this.highlightBars([j, j + 1], 'comparing');
        comparisons++;
        accesses += 2;
        this.updateStats(comparisons, swaps, accesses);
        document.getElementById('stepExplanation').textContent = `Comparing arr[${j}] (${this.array[j]}) with arr[${j + 1}] (${this.array[j + 1]})`;
        await this.delay(this.animationSpeed);

        if (this.array[j] > this.array[j + 1]) {
          this.highlightBars([j, j + 1], 'swapping');
          [this.array[j], this.array[j + 1]] = [this.array[j + 1], this.array[j]];
          swaps++;
          accesses += 2;
          this.updateStats(comparisons, swaps, accesses);
          document.getElementById('stepExplanation').textContent = `Swapping ${this.array[j + 1]} and ${this.array[j]}`;
          this.renderBars();
          this.highlightBars([j, j + 1], 'swapping');
          await this.delay(this.animationSpeed);
        }

        this.resetBarColors();
      }
      this.highlightBars([n - i - 1], 'sorted');
      this.array[n - i - 1] = this.array[n - i - 1]; // Force render
      this.renderBars();
      this.highlightBars([n - i - 1], 'sorted');
    }

    this.highlightBars([0], 'sorted');
    this.completeSort();
    this.addHistory('Complete', `Bubble sort finished. Total comparisons: ${comparisons}, swaps: ${swaps}`);
  }

  // ===== SELECTION SORT =====
  async runSelectionSort() {
    this.isRunning = true;
    document.getElementById('sortBtn').disabled = true;
    document.getElementById('stopBtn').disabled = false;
    document.getElementById('status').textContent = 'Running...';

    let comparisons = 0, swaps = 0, accesses = 0;
    const n = this.array.length;

    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      this.highlightBars([minIdx], 'pivot');

      for (let j = i + 1; j < n; j++) {
        if (!this.isRunning) return;

        this.highlightBars([minIdx, j], 'comparing');
        comparisons++;
        accesses += 2;
        this.updateStats(comparisons, swaps, accesses);
        document.getElementById('stepExplanation').textContent = `Comparing arr[${minIdx}] (${this.array[minIdx]}) with arr[${j}] (${this.array[j]})`;
        await this.delay(this.animationSpeed);

        if (this.array[j] < this.array[minIdx]) {
          this.resetBarColors();
          minIdx = j;
          this.highlightBars([minIdx], 'pivot');
        }

        this.resetBarColors();
        this.highlightBars([minIdx], 'pivot');
      }

      if (minIdx !== i) {
        this.highlightBars([i, minIdx], 'swapping');
        [this.array[i], this.array[minIdx]] = [this.array[minIdx], this.array[i]];
        swaps++;
        accesses += 2;
        this.updateStats(comparisons, swaps, accesses);
        document.getElementById('stepExplanation').textContent = `Swapping ${this.array[minIdx]} and ${this.array[i]}`;
        this.renderBars();
        await this.delay(this.animationSpeed);
      }

      this.resetBarColors();
      this.highlightBars([i], 'sorted');
      this.renderBars();
      this.highlightBars([i], 'sorted');
    }

    this.highlightBars([n - 1], 'sorted');
    this.completeSort();
    this.addHistory('Complete', `Selection sort finished. Comparisons: ${comparisons}, swaps: ${swaps}`);
  }

  // ===== INSERTION SORT =====
  async runInsertionSort() {
    this.isRunning = true;
    document.getElementById('sortBtn').disabled = true;
    document.getElementById('stopBtn').disabled = false;
    document.getElementById('status').textContent = 'Running...';

    let comparisons = 0, swaps = 0, accesses = 0;
    const n = this.array.length;

    for (let i = 1; i < n; i++) {
      const key = this.array[i];
      let j = i - 1;

      this.highlightBars([i], 'pivot');
      document.getElementById('stepExplanation').textContent = `Selecting element ${key} at index ${i}`;
      accesses++;
      await this.delay(this.animationSpeed);

      while (j >= 0 && this.array[j] > key) {
        if (!this.isRunning) return;

        this.highlightBars([j, j + 1], 'comparing');
        comparisons++;
        accesses++;
        this.updateStats(comparisons, swaps, accesses);
        document.getElementById('stepExplanation').textContent = `Shifting ${this.array[j]} right (arr[${j}] > ${key})`;
        await this.delay(this.animationSpeed);

        this.array[j + 1] = this.array[j];
        swaps++;
        accesses++;
        this.updateStats(comparisons, swaps, accesses);
        this.renderBars();
        this.highlightBars([j, j + 1], 'swapping');
        await this.delay(this.animationSpeed);

        j--;
        this.resetBarColors();
      }

      this.array[j + 1] = key;
      accesses++;
      this.renderBars();
      await this.delay(this.animationSpeed);
    }

    this.resetBarColors();
    for (let i = 0; i < n; i++) {
      this.highlightBars([i], 'sorted');
    }
    this.completeSort();
    this.addHistory('Complete', `Insertion sort finished. Comparisons: ${comparisons}, shifts: ${swaps}`);
  }

  // ===== MERGE SORT =====
  async runMergeSort() {
    this.isRunning = true;
    document.getElementById('sortBtn').disabled = true;
    document.getElementById('stopBtn').disabled = false;
    document.getElementById('status').textContent = 'Running...';
    document.getElementById('stepExplanation').textContent = 'Starting merge sort (divide and conquer)';

    this.stats = { comparisons: 0, swaps: 0, accesses: 0 };

    await this.mergeSortHelper(0, this.array.length - 1);

    if (this.isRunning) {
      this.resetBarColors();
      for (let i = 0; i < this.array.length; i++) {
        this.highlightBars([i], 'sorted');
      }
      this.completeSort();
      this.addHistory('Complete', `Merge sort finished. Comparisons: ${this.stats.comparisons}`);
    }
  }

  async mergeSortHelper(left, right) {
    if (left >= right || !this.isRunning) return;

    const mid = Math.floor((left + right) / 2);
    document.getElementById('stepExplanation').textContent = `Dividing array from ${left} to ${right} at mid ${mid}`;
    await this.delay(this.animationSpeed);

    await this.mergeSortHelper(left, mid);
    await this.mergeSortHelper(mid + 1, right);
    await this.merge(left, mid, right);
  }

  async merge(left, mid, right) {
    if (!this.isRunning) return;

    const leftArr = this.array.slice(left, mid + 1);
    const rightArr = this.array.slice(mid + 1, right + 1);
    this.stats.accesses += right - left + 1;

    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length) {
      if (!this.isRunning) return;

      this.highlightBars([left + i, mid + 1 + j], 'comparing');
      this.stats.comparisons++;
      this.updateStats(this.stats.comparisons, this.stats.swaps, this.stats.accesses);
      document.getElementById('stepExplanation').textContent = `Merging: comparing ${leftArr[i]} vs ${rightArr[j]}`;
      await this.delay(this.animationSpeed);

      if (leftArr[i] <= rightArr[j]) {
        this.array[k] = leftArr[i];
        i++;
      } else {
        this.array[k] = rightArr[j];
        j++;
      }
      this.stats.swaps++;
      this.stats.accesses++;
      k++;
      this.renderBars();
      this.resetBarColors();
    }

    while (i < leftArr.length) {
      if (!this.isRunning) return;
      this.array[k] = leftArr[i];
      this.highlightBars([k], 'swapping');
      this.stats.accesses++;
      i++;
      k++;
      this.renderBars();
      await this.delay(this.animationSpeed);
    }

    while (j < rightArr.length) {
      if (!this.isRunning) return;
      this.array[k] = rightArr[j];
      this.highlightBars([k], 'swapping');
      this.stats.accesses++;
      j++;
      k++;
      this.renderBars();
      await this.delay(this.animationSpeed);
    }

    this.resetBarColors();
    this.updateStats(this.stats.comparisons, this.stats.swaps, this.stats.accesses);
  }

  // ===== QUICK SORT =====
  async runQuickSort() {
    this.isRunning = true;
    document.getElementById('sortBtn').disabled = true;
    document.getElementById('stopBtn').disabled = false;
    document.getElementById('status').textContent = 'Running...';
    document.getElementById('stepExplanation').textContent = 'Starting quick sort (divide and conquer with pivot)';

    this.stats = { comparisons: 0, swaps: 0, accesses: 0 };

    await this.quickSortHelper(0, this.array.length - 1);

    if (this.isRunning) {
      this.resetBarColors();
      for (let i = 0; i < this.array.length; i++) {
        this.highlightBars([i], 'sorted');
      }
      this.completeSort();
      this.addHistory('Complete', `Quick sort finished. Comparisons: ${this.stats.comparisons}, swaps: ${this.stats.swaps}`);
    }
  }

  async quickSortHelper(low, high) {
    if (low < high && this.isRunning) {
      const pi = await this.partition(low, high);
      await this.quickSortHelper(low, pi - 1);
      await this.quickSortHelper(pi + 1, high);
    }
  }

  async partition(low, high) {
    const pivot = this.array[high];
    this.stats.accesses++;
    this.highlightBars([high], 'pivot');
    document.getElementById('stepExplanation').textContent = `Pivot: ${pivot}`;
    await this.delay(this.animationSpeed);

    let i = low - 1;

    for (let j = low; j < high; j++) {
      if (!this.isRunning) return low;

      this.highlightBars([j], 'comparing');
      this.stats.comparisons++;
      this.stats.accesses++;
      this.updateStats(this.stats.comparisons, this.stats.swaps, this.stats.accesses);
      document.getElementById('stepExplanation').textContent = `Comparing ${this.array[j]} with pivot ${pivot}`;
      await this.delay(this.animationSpeed);

      if (this.array[j] < pivot) {
        i++;
        this.highlightBars([i, j], 'swapping');
        [this.array[i], this.array[j]] = [this.array[j], this.array[i]];
        this.stats.swaps++;
        this.stats.accesses += 2;
        this.updateStats(this.stats.comparisons, this.stats.swaps, this.stats.accesses);
        this.renderBars();
        this.highlightBars([high], 'pivot');
        await this.delay(this.animationSpeed);
      }

      this.resetBarColors();
      this.highlightBars([high], 'pivot');
    }

    [this.array[i + 1], this.array[high]] = [this.array[high], this.array[i + 1]];
    this.stats.swaps++;
    this.stats.accesses += 2;
    this.renderBars();
    document.getElementById('stepExplanation').textContent = `Placed pivot ${pivot} at position ${i + 1}`;
    await this.delay(this.animationSpeed);

    this.resetBarColors();
    this.highlightBars([i + 1], 'sorted');
    this.renderBars();
    this.highlightBars([i + 1], 'sorted');

    return i + 1;
  }

  completeSort() {
    this.isRunning = false;
    document.getElementById('sortBtn').disabled = false;
    document.getElementById('stopBtn').disabled = true;
    document.getElementById('status').textContent = 'Completed!';
    document.getElementById('status').style.color = 'var(--success-500)';
    document.getElementById('stepExplanation').textContent = 'Sorting complete!';
  }

  stopSort() {
    this.isRunning = false;
    document.getElementById('sortBtn').disabled = false;
    document.getElementById('stopBtn').disabled = true;
    document.getElementById('status').textContent = 'Stopped';
    document.getElementById('status').style.color = 'var(--warning-500)';
    this.resetBarColors();
    this.addHistory('Stopped', 'Sorting algorithm interrupted');
  }

  setupEventListeners() {
    const startSort = () => {
      if (this.isRunning) return;
      this.stats = { comparisons: 0, swaps: 0, accesses: 0 };
      this.updateStats(0, 0, 0);
      document.getElementById('status').style.color = 'var(--text-secondary)';

      switch (this.currentSection) {
        case 'bubble': this.runBubbleSort(); break;
        case 'selection': this.runSelectionSort(); break;
        case 'insertion': this.runInsertionSort(); break;
        case 'merge': this.runMergeSort(); break;
        case 'quick': this.runQuickSort(); break;
      }
    };

    document.getElementById('sortBtn').addEventListener('click', startSort);
    document.getElementById('stopBtn').addEventListener('click', () => this.stopSort());

    document.getElementById('resetBtn').addEventListener('click', () => {
      this.stopSort();
      this.array = Array.from({ length: parseInt(document.getElementById('sizeSelect').value) }, () => Math.floor(Math.random() * 100));
      this.renderBars();
      this.updateStats(0, 0, 0);
      document.getElementById('status').textContent = 'Ready';
      document.getElementById('status').style.color = 'var(--text-secondary)';
      document.getElementById('stepExplanation').textContent = '';
      this.history = [];
      this.renderHistory();
    });

    document.getElementById('randomizeBtn').addEventListener('click', () => {
      if (this.isRunning) return;
      this.array = Array.from({ length: parseInt(document.getElementById('sizeSelect').value) }, () => Math.floor(Math.random() * 100));
      this.renderBars();
    });

    document.getElementById('sizeSelect').addEventListener('change', () => {
      if (this.isRunning) return;
      this.array = Array.from({ length: parseInt(document.getElementById('sizeSelect').value) }, () => Math.floor(Math.random() * 100));
      this.renderBars();
    });

    document.getElementById('speedSlider').addEventListener('input', (e) => {
      this.animationSpeed = 500 - parseInt(e.target.value);
      document.getElementById('speedValue').textContent = `${this.animationSpeed}ms`;
    });

    document.getElementById('stepBtn').addEventListener('click', () => {
      if (this.isRunning) return;
      // Single step implementation would go here
      this.app.showNotification('Step mode: Coming soon!', 'info');
    });
  }

  renderSection(section) {
    const visCol = document.getElementById('visualizationColumn');
    const infoCol = document.getElementById('infoColumn');

    visCol.innerHTML = this.renderVisualization();

    const algos = {
      bubble: { name: 'Bubble Sort', time: 'O(n²)', worst: 'O(n²)', best: 'O(n)', space: 'O(1)' },
      selection: { name: 'Selection Sort', time: 'O(n²)', worst: 'O(n²)', best: 'O(n²)', space: 'O(1)' },
      insertion: { name: 'Insertion Sort', time: 'O(n²)', worst: 'O(n²)', best: 'O(n)', space: 'O(1)' },
      merge: { name: 'Merge Sort', time: 'O(n log n)', worst: 'O(n log n)', best: 'O(n log n)', space: 'O(n)' },
      quick: { name: 'Quick Sort', time: 'O(n log n)', worst: 'O(n²)', best: 'O(n log n)', space: 'O(log n)' }
    };

    const algo = algos[section];
    document.getElementById('algoTitle').textContent = `${algo.name} Visualization`;
    document.getElementById('complexityBadge').textContent = algo.time;

    if (algo.time !== 'O(n²)') {
      document.getElementById('complexityBadge').classList.remove('badge-primary');
      document.getElementById('complexityBadge').classList.add('badge-success');
    }

    this.renderBars();
    this.renderHistory();
    this.setupEventListeners();

    infoCol.innerHTML = this.getInfoPanel(section, {
      name: algo.name,
      description: this.getAlgoDescription(section),
      timeComplexity: algo.time,
      bestCase: algo.best,
      worstCase: algo.worst,
      spaceComplexity: algo.space,
      stable: section !== 'selection' && section !== 'quick' ? 'Yes' : 'No',
      inPlace: section === 'merge' ? 'No' : 'Yes',
      howItWorks: this.getAlgoHowItWorks(section)
    });
  }

  getAlgoDescription(algo) {
    const descriptions = {
      bubble: 'Bubble Sort repeatedly compares adjacent elements and swaps them if they are in wrong order, "bubbling" larger elements to the end.',
      selection: 'Selection Sort finds the minimum element in unsorted portion and places it at the beginning by swapping.',
      insertion: 'Insertion Sort builds the sorted array one element at a time by inserting each element in its correct position.',
      merge: 'Merge Sort divides the array recursively until single elements, then merges sorted subarrays back together.',
      quick: 'Quick Sort selects a pivot, partitions array around it, and recursively sorts the partitions.'
    };
    return descriptions[algo];
  }

  getAlgoHowItWorks(algo) {
    const how = {
      bubble: [
        'Start from the first element',
        'Compare adjacent elements (arr[i] and arr[i+1])',
        'Swap if left > right',
        'After first pass, largest element is at end',
        'Repeat for remaining unsorted portion'
      ],
      selection: [
        'Find minimum element in unsorted array',
        'Swap it with first unsorted element',
        'Move boundary of sorted portion one element right',
        'Repeat until array is sorted'
      ],
      insertion: [
        'Start from second element (index 1)',
        'Compare with elements in sorted portion (left side)',
        'Shift larger elements one position right',
        'Insert current element in correct position',
        'Repeat for remaining elements'
      ],
      merge: [
        'Divide array into two halves',
        'Recursively sort each half',
        'Merge two sorted halves by comparing elements',
        'Use temporary array for merging',
        'Copy merged result back to original array'
      ],
      quick: [
        'Choose a pivot element (usually last)',
        'Partition: elements < pivot go left, > pivot go right',
        'Pivot is now in its final sorted position',
        'Recursively sort left and right partitions',
        'Base case: single element or empty array'
      ]
    };
    return how[algo];
  }

  getInfoPanel(section, info) {
    return `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">${info.name}</h2>
        </div>
        <div class="card-content">
          <div class="theory-section">
            <h4 class="theory-title">Description</h4>
            <p class="theory-content">${info.description}</p>
          </div>

          <div class="theory-section">
            <h4 class="theory-title">Complexity Analysis</h4>
            <div class="complexity-grid">
              <div class="complexity-item">
                <div class="complexity-label">Best Case</div>
                <div class="complexity-value">${info.bestCase}</div>
              </div>
              <div class="complexity-item">
                <div class="complexity-label">Average</div>
                <div class="complexity-value">${info.timeComplexity}</div>
              </div>
              <div class="complexity-item">
                <div class="complexity-label">Worst Case</div>
                <div class="complexity-value">${info.worstCase}</div>
              </div>
              <div class="complexity-item">
                <div class="complexity-label">Space</div>
                <div class="complexity-value">${info.spaceComplexity}</div>
              </div>
            </div>
          </div>

          <div class="theory-section">
            <h4 class="theory-title">Properties</h4>
            <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;">
              <span class="badge ${info.stable === 'Yes' ? 'badge-success' : 'badge-warning'}">Stable: ${info.stable}</span>
              <span class="badge badge-primary">In-place: ${info.inPlace}</span>
            </div>
          </div>

          <div class="theory-section">
            <h4 class="theory-title">How It Works</h4>
            <ol style="padding-left: var(--space-5); color: var(--text-secondary); font-size: 0.875rem;">
              ${info.howItWorks.map(step => `<li style="margin-bottom: var(--space-1);">${step}</li>`).join('')}
            </ol>
          </div>

          <div class="theory-section">
            <h4 class="theory-title">When to Use</h4>
            <ul class="list-disc">
              ${section === 'bubble' ? '<li>Small datasets</li><li>When simplicity is preferred</li><li>Nearly sorted data' : ''}
              ${section === 'selection' ? '<li>Small datasets</li><li>When memory writes are costly</li><li>When simplicity is preferred' : ''}
              ${section === 'insertion' ? '<li>Small or nearly sorted datasets</li><li>Online sorting (sort as you receive)</li><li>When stability matters' : ''}
              ${section === 'merge' ? '<li>Large datasets</li><li>External sorting (disk-based)</li><li>Linked lists</li><li>When stability matters' : ''}
              ${section === 'quick' ? '<li>Large datasets</li><li>When average performance matters</li><li>In-place sorting needed</li><li>General-purpose sorting' : ''}
            </ul>
          </div>
        </div>
      </div>
    `;
  }
}
