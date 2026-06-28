// Arrays Page - 1D, 2D, Multi-Dimensional
export class ArraysPage {
  constructor(app) {
    this.app = app;
    this.currentSection = '1d';
    this.history = [];
    this.animationSpeed = 500;
  }

  render(section = '1d') {
    this.currentSection = section;
    this.history = [];
    const content = document.getElementById('contentArea');

    content.innerHTML = `
      <div class="page-container fade-in">
        <header class="page-header">
          <h1 class="page-title">Array Visualizations</h1>
          <p class="page-description">
            Explore 1D, 2D, and Multi-Dimensional arrays with interactive operations
          </p>
        </header>

        <div class="tabs mb-4" id="arrayTabs">
          <button class="tab ${section === '1d' ? 'active' : ''}" data-tab="1d">1D Array</button>
          <button class="tab ${section === '2d' ? 'active' : ''}" data-tab="2d">2D Array</button>
          <button class="tab ${section === 'multi' ? 'active' : ''}" data-tab="multi">Multi-Dimensional</button>
        </div>

        <div class="grid-2" id="mainContent">
          <div id="visualizationColumn"></div>
          <div id="infoColumn"></div>
        </div>
      </div>
    `;

    // Setup tab switching
    document.querySelectorAll('#arrayTabs .tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#arrayTabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.currentSection = tab.dataset.tab;
        this.history = [];
        this.renderSection(this.currentSection);
      });
    });

    this.renderSection(section);
  }

  renderSection(section) {
    switch (section) {
      case '1d':
        this.render1DArray();
        break;
      case '2d':
        this.render2DArray();
        break;
      case 'multi':
        this.renderMultiArray();
        break;
    }
  }

  render1DArray() {
    const visCol = document.getElementById('visualizationColumn');
    const infoCol = document.getElementById('infoColumn');

    let array = [64, 25, 12, 22, 11, 90, 42];
    let highlightedIndex = -1;
    let selectedIndex = -1;

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">1D Array Visualization</h2>
          <span class="badge badge-primary">${array.length} elements</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" id="arrayVis">
            <div id="arrayDisplay" class="array-container"></div>
          </div>

          <div class="controls-panel" style="margin-top: var(--space-4);">
            <div class="control-group">
              <label class="control-label">Index</label>
              <input type="number" class="input input-sm" id="indexInput" min="0" max="${array.length - 1}" value="0">
            </div>
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="number" class="input" id="valueInput" value="50">
            </div>
            <button class="btn btn-primary" id="insertBtn">Insert</button>
            <button class="btn btn-success" id="updateBtn">Update</button>
            <button class="btn btn-danger" id="deleteBtn">Delete</button>
            <button class="btn btn-secondary" id="searchBtn">Search</button>
          </div>

          <div class="controls-panel mt-2">
            <div class="control-group">
              <label class="control-label">Speed</label>
              <input type="range" class="speed-slider" id="speedSlider" min="100" max="2000" value="${2000 - this.animationSpeed}">
              <span class="speed-value">${this.animationSpeed}ms</span>
            </div>
            <button class="btn btn-secondary btn-sm" id="randomizeBtn">Randomize</button>
            <button class="btn btn-secondary btn-sm" id="clearBtn">Clear</button>
          </div>

          <div id="alertsArea" class="mt-2"></div>
        </div>
      </div>

      <div class="card mt-4">
        <div class="card-header">
          <h3 class="card-title">Operation History</h3>
        </div>
        <div class="card-content">
          <div id="historyPanel" class="history-panel"></div>
        </div>
      </div>
    `;

    const renderArray = () => {
      const container = document.getElementById('arrayDisplay');
      container.innerHTML = '';

      if (array.length === 0) {
        container.innerHTML = '<div style="color: var(--text-tertiary); text-align: center; padding: var(--space-8);">Array is empty. Add elements to visualize.</div>';
        return;
      }

      array.forEach((val, idx) => {
        const el = document.createElement('div');
        el.className = 'array-element';
        if (idx === highlightedIndex) el.classList.add('highlighted');
        if (idx === selectedIndex) el.classList.add('selected');
        el.innerHTML = `${val}<span class="array-index">[${idx}]</span>`;
        el.addEventListener('click', () => {
          document.getElementById('indexInput').value = idx;
          document.getElementById('valueInput').value = val;
          selectedIndex = idx;
          renderArray();
        });
        container.appendChild(el);
      });
    };

    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderHistory();
    };

    const renderHistory = () => {
      const panel = document.getElementById('historyPanel');
      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center; padding: var(--space-4);">No operations yet</div>';
        return;
      }

      panel.innerHTML = this.history.slice(0, 10).map(item => `
        <div class="history-item">
          <div class="history-icon ${item.action.toLowerCase()}">${item.action[0]}</div>
          <div class="history-content">
            <div class="history-action">${item.action}</div>
            <div class="history-details">${item.details}</div>
          </div>
          <div class="history-time">${item.time.toLocaleTimeString()}</div>
        </div>
      `).join('');
    };

    const showAnimation = async (index, className = 'highlighted') => {
      highlightedIndex = index;
      renderArray();
      await this.delay(this.animationSpeed);
      highlightedIndex = -1;
      renderArray();
    };

    this.updateSpeedSlider();
    renderArray();
    renderHistory();

    document.getElementById('insertBtn').addEventListener('click', async () => {
      const value = parseInt(document.getElementById('valueInput').value);
      if (isNaN(value)) {
        this.app.showNotification('Please enter a valid value', 'error');
        return;
      }
      if (array.length >= 15) {
        this.app.showNotification('Array size limit reached', 'warning');
        return;
      }
      array.push(value);
      await showAnimation(array.length - 1);
      addHistory('Insert', `Added ${value} at index ${array.length - 1}`);
      renderArray();
    });

    document.getElementById('updateBtn').addEventListener('click', async () => {
      const index = parseInt(document.getElementById('indexInput').value);
      const value = parseInt(document.getElementById('valueInput').value);

      if (index < 0 || index >= array.length) {
        this.app.showNotification('Invalid index', 'error');
        return;
      }

      const oldValue = array[index];
      array[index] = value;
      await showAnimation(index);
      addHistory('Update', `Changed index ${index} from ${oldValue} to ${value}`);
      renderArray();
    });

    document.getElementById('deleteBtn').addEventListener('click', async () => {
      const index = parseInt(document.getElementById('indexInput').value);

      if (index < 0 || index >= array.length) {
        this.app.showNotification('Invalid index', 'error');
        return;
      }

      if (array.length === 0) {
        this.app.showNotification('Array is empty - underflow!', 'error');
        return;
      }

      const removed = array.splice(index, 1)[0];
      await showAnimation(Math.min(index, array.length - 1));
      addHistory('Delete', `Removed ${removed} from index ${index}`);
      renderArray();
    });

    document.getElementById('searchBtn').addEventListener('click', async () => {
      const value = parseInt(document.getElementById('valueInput').value);
      addHistory('Search', `Searching for ${value} (linear search)`);

      for (let i = 0; i < array.length; i++) {
        highlightedIndex = i;
        renderArray();
        await this.delay(this.animationSpeed);

        if (array[i] === value) {
          this.app.showNotification(`Found ${value} at index ${i}`, 'success');
          addHistory('Found', `${value} found at index ${i}`);
          highlightedIndex = -1;
          renderArray();
          return;
        }
      }

      this.app.showNotification(`${value} not found`, 'warning');
      addHistory('Not Found', `${value} not in array`);
      highlightedIndex = -1;
      renderArray();
    });

    document.getElementById('randomizeBtn').addEventListener('click', () => {
      array = Array.from({ length: 7 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 100));
      selectedIndex = -1;
      addHistory('Randomize', `Generated ${array.length} random values`);
      renderArray();
    });

    document.getElementById('clearBtn').addEventListener('click', () => {
      array = [];
      addHistory('Clear', 'Array cleared');
      renderArray();
    });

    infoCol.innerHTML = this.getInfoPanel('1d', {
      description: 'A one-dimensional array is a linear collection of elements stored in contiguous memory locations, accessed by index.',
      operations: ['Access by index: O(1)', 'Search: O(n)', 'Insert at end: O(1)', 'Insert at position: O(n)', 'Delete: O(n)'],
      timeComplexity: 'Access O(1), Search O(n), Insert/Delete O(n)',
      spaceComplexity: 'O(n) for n elements',
      applications: ['Lists', 'Buffers', 'Lookup tables', 'Caching', 'Dynamic programming'],
      advantages: ['Random access O(1)', 'Cache friendly', 'Simple implementation', 'Memory efficient'],
      disadvantages: ['Fixed size (static arrays)', 'Insertion/deletion O(n)', 'Memory waste if oversized']
    });
  }

  render2DArray() {
    const visCol = document.getElementById('visualizationColumn');

    let rows = 0;
    let cols = 0;
    let matrix = null;
    let selectedCell = { row: -1, col: -1 };
    let highlightedCells = [];
    this.history = [];

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">2D Array (Matrix) Visualization</h2>
          <span class="badge badge-primary" id="matrixSizeBadge">Not Created</span>
        </div>
        <div class="card-content">
          <div class="card mb-4" style="padding: var(--space-4); background: var(--surface-glass);">
            <h4 style="font-size: 0.875rem; font-weight: 600; margin-bottom: var(--space-3); color: var(--text-primary);">Create Matrix</h4>
            <div class="controls-panel">
              <div class="control-group">
                <label class="control-label">Rows</label>
                <input type="number" class="input input-sm" id="matrixRowsInput" min="1" max="10" value="3">
              </div>
              <div class="control-group">
                <label class="control-label">Columns</label>
                <input type="number" class="input input-sm" id="matrixColsInput" min="1" max="10" value="4">
              </div>
              <button class="btn btn-primary" id="createMatrixBtn">Create Matrix</button>
            </div>
          </div>

          <div class="visualization-container" id="matrixVis" style="min-height: 250px;">
            <div style="display: flex; flex-direction: column; align-items: center; padding: var(--space-4);">
              <div id="matrixDisplay" style="color: var(--text-tertiary); text-align: center; padding: var(--space-8);">Enter rows and columns, then click "Create Matrix"</div>
            </div>
          </div>

          <div id="matrixControls" style="display: none;">
            <div class="controls-panel">
              <div class="control-group">
                <label class="control-label">Row</label>
                <input type="number" class="input input-sm" id="rowInput" min="0" value="0">
              </div>
              <div class="control-group">
                <label class="control-label">Col</label>
                <input type="number" class="input input-sm" id="colInput" min="0" value="0">
              </div>
              <div class="control-group">
                <label class="control-label">Value</label>
                <input type="number" class="input" id="cellValue" value="50">
              </div>
            </div>

            <div class="controls-panel mt-2">
              <button class="btn btn-primary" id="updateCellBtn">Update Cell</button>
              <button class="btn btn-success" id="insertCellBtn">Set Value</button>
              <button class="btn btn-danger" id="deleteCellBtn">Clear Cell</button>
            </div>

            <div class="controls-panel mt-2">
              <button class="btn btn-secondary" id="searchMatrixBtn">Search</button>
              <button class="btn btn-secondary" id="rowTraversalBtn">Row Traversal</button>
              <button class="btn btn-secondary" id="colTraversalBtn">Column Traversal</button>
              <button class="btn btn-secondary" id="diagonalBtn">Diagonal</button>
            </div>

            <div class="controls-panel mt-2">
              <button class="btn btn-secondary btn-sm" id="randomMatrix">Randomize</button>
              <button class="btn btn-secondary btn-sm" id="transposeBtn">Transpose</button>
              <button class="btn btn-secondary btn-sm" id="rotateBtn">Rotate 90°</button>
            </div>

            <div id="cellInfo" class="mt-4" style="padding: var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md);">
              <strong style="color: var(--text-primary);">Selected:</strong>
              <span id="selectedInfo" style="color: var(--text-secondary);">Click a cell to select</span>
            </div>
          </div>

          <div class="card mt-4">
            <div class="card-header">
              <h3 class="card-title">Operation History</h3>
            </div>
            <div class="card-content">
              <div id="historyPanel2D" class="history-panel"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderHistory2D();
    };

    const renderHistory2D = () => {
      const panel = document.getElementById('historyPanel2D');
      if (!panel) return;
      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center; padding: var(--space-4);">No operations yet</div>';
        return;
      }

      panel.innerHTML = this.history.slice(0, 10).map(item => `
        <div class="history-item">
          <div class="history-icon">${item.action[0]}</div>
          <div class="history-content">
            <div class="history-action">${item.action}</div>
            <div class="history-details">${item.details}</div>
          </div>
        </div>
      `).join('');
    };

    const renderMatrix = () => {
      const container = document.getElementById('matrixDisplay');
      if (!matrix) {
        container.innerHTML = '<div style="color: var(--text-tertiary); text-align: center; padding: var(--space-8);">Matrix not created yet</div>';
        return;
      }

      container.innerHTML = '';

      // Column headers
      const headerRow = document.createElement('div');
      headerRow.style.cssText = 'display: flex; gap: 2px; margin-left: 40px;';
      for (let j = 0; j < cols; j++) {
        const header = document.createElement('div');
        header.style.cssText = 'width: 50px; text-align: center; font-size: 0.7rem; color: var(--text-tertiary);';
        header.textContent = `[${j}]`;
        headerRow.appendChild(header);
      }
      container.appendChild(headerRow);

      for (let i = 0; i < rows; i++) {
        const row = document.createElement('div');
        row.style.cssText = 'display: flex; gap: 2px; align-items: center;';

        const rowHeader = document.createElement('div');
        rowHeader.style.cssText = 'width: 40px; font-size: 0.7rem; color: var(--text-tertiary); text-align: right; padding-right: var(--space-1);';
        rowHeader.textContent = `[${i}]`;
        row.appendChild(rowHeader);

        for (let j = 0; j < cols; j++) {
          const cell = document.createElement('div');
          cell.className = 'grid-cell';
          cell.style.cssText = 'width: 50px; height: 50px; display: flex; align-items: center; justify-content: center; background: var(--surface-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: 0.875rem; cursor: pointer; transition: all var(--transition-fast);';

          if (selectedCell.row === i && selectedCell.col === j) {
            cell.style.background = 'var(--gradient-primary)';
            cell.style.color = 'white';
            cell.style.borderColor = 'var(--primary-500)';
          }

          if (highlightedCells.some(c => c.row === i && c.col === j)) {
            cell.style.background = 'var(--accent-500)';
            cell.style.color = 'white';
          }

          cell.textContent = matrix[i][j];
          cell.addEventListener('click', () => {
            if (!matrix) return;
            selectedCell = { row: i, col: j };
            document.getElementById('rowInput').value = i;
            document.getElementById('colInput').value = j;
            document.getElementById('cellValue').value = matrix[i][j];
            document.getElementById('selectedInfo').textContent = `[${i}][${j}] = ${matrix[i][j]}`;
            renderMatrix();
          });
          row.appendChild(cell);
        }
        container.appendChild(row);
      }
    };

    const createMatrix = () => {
      rows = parseInt(document.getElementById('matrixRowsInput').value) || 3;
      cols = parseInt(document.getElementById('matrixColsInput').value) || 4;

      rows = Math.max(1, Math.min(10, rows));
      cols = Math.max(1, Math.min(10, cols));

      matrix = Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => Math.floor(Math.random() * 100))
      );

      document.getElementById('matrixSizeBadge').textContent = `${rows}x${cols}`;
      document.getElementById('matrixControls').style.display = 'block';
      document.getElementById('rowInput').max = rows - 1;
      document.getElementById('colInput').max = cols - 1;

      addHistory('Create', `Created ${rows}x${cols} matrix`);
      renderMatrix();
    };

    // Create matrix button
    document.getElementById('createMatrixBtn').addEventListener('click', createMatrix);

    // Update cell
    document.getElementById('updateCellBtn').addEventListener('click', () => {
      if (!matrix) return;
      const row = parseInt(document.getElementById('rowInput').value);
      const col = parseInt(document.getElementById('colInput').value);
      const value = parseInt(document.getElementById('cellValue').value);

      if (row >= 0 && row < rows && col >= 0 && col < cols) {
        const oldValue = matrix[row][col];
        matrix[row][col] = value;
        selectedCell = { row, col };
        addHistory('Update', `Changed [${row}][${col}] from ${oldValue} to ${value}`);
        renderMatrix();
      } else {
        this.app.showNotification('Invalid row or column', 'error');
      }
    });

    // Set value (same as update for arrays)
    document.getElementById('insertCellBtn').addEventListener('click', () => {
      if (!matrix) return;
      const row = parseInt(document.getElementById('rowInput').value);
      const col = parseInt(document.getElementById('colInput').value);
      const value = parseInt(document.getElementById('cellValue').value);

      if (row >= 0 && row < rows && col >= 0 && col < cols) {
        matrix[row][col] = value;
        selectedCell = { row, col };
        addHistory('Set', `Set [${row}][${col}] = ${value}`);
        renderMatrix();
      }
    });

    // Clear cell
    document.getElementById('deleteCellBtn').addEventListener('click', () => {
      if (!matrix) return;
      const row = parseInt(document.getElementById('rowInput').value);
      const col = parseInt(document.getElementById('colInput').value);

      if (row >= 0 && row < rows && col >= 0 && col < cols) {
        const oldValue = matrix[row][col];
        matrix[row][col] = 0;
        addHistory('Clear', `Cleared [${row}][${col}] (was ${oldValue})`);
        renderMatrix();
      }
    });

    // Search
    document.getElementById('searchMatrixBtn').addEventListener('click', async () => {
      if (!matrix) return;
      const value = parseInt(document.getElementById('cellValue').value);
      addHistory('Search', `Searching for ${value}`);

      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          highlightedCells = [{ row: i, col: j }];
          renderMatrix();
          await this.delay(this.animationSpeed / 2);

          if (matrix[i][j] === value) {
            this.app.showNotification(`Found ${value} at [${i}][${j}]`, 'success');
            addHistory('Found', `${value} found at [${i}][${j}]`);
            highlightedCells = [];
            renderMatrix();
            return;
          }
        }
      }

      this.app.showNotification(`${value} not found`, 'warning');
      addHistory('Not Found', `${value} not in matrix`);
      highlightedCells = [];
      renderMatrix();
    });

    // Row traversal
    document.getElementById('rowTraversalBtn').addEventListener('click', async () => {
      if (!matrix) return;
      highlightedCells = [];
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          highlightedCells = [{ row: i, col: j }];
          renderMatrix();
          await this.delay(this.animationSpeed / 2);
        }
      }
      highlightedCells = [];
      addHistory('Traverse', 'Row traversal complete');
      renderMatrix();
    });

    // Column traversal
    document.getElementById('colTraversalBtn').addEventListener('click', async () => {
      if (!matrix) return;
      highlightedCells = [];
      for (let j = 0; j < cols; j++) {
        for (let i = 0; i < rows; i++) {
          highlightedCells = [{ row: i, col: j }];
          renderMatrix();
          await this.delay(this.animationSpeed / 2);
        }
      }
      highlightedCells = [];
      addHistory('Traverse', 'Column traversal complete');
      renderMatrix();
    });

    // Diagonal
    document.getElementById('diagonalBtn').addEventListener('click', async () => {
      if (!matrix) return;
      const n = Math.min(rows, cols);
      highlightedCells = [];
      for (let i = 0; i < n; i++) {
        highlightedCells.push({ row: i, col: i });
        renderMatrix();
        await this.delay(this.animationSpeed);
      }
      await this.delay(500);
      highlightedCells = [];
      addHistory('Traverse', 'Diagonal traversal complete');
      renderMatrix();
    });

    // Randomize
    document.getElementById('randomMatrix').addEventListener('click', () => {
      if (!matrix) return;
      matrix = Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => Math.floor(Math.random() * 100))
      );
      addHistory('Randomize', 'Matrix randomized');
      renderMatrix();
    });

    // Transpose
    document.getElementById('transposeBtn').addEventListener('click', () => {
      if (!matrix) return;
      const transposed = matrix[0].map((_, colIndex) => matrix.map(row => row[colIndex]));
      matrix = transposed;
      [rows, cols] = [cols, rows];
      document.getElementById('matrixSizeBadge').textContent = `${rows}x${cols}`;
      document.getElementById('rowInput').max = rows - 1;
      document.getElementById('colInput').max = cols - 1;
      addHistory('Transpose', `Matrix transposed to ${rows}x${cols}`);
      renderMatrix();
    });

    // Rotate
    document.getElementById('rotateBtn').addEventListener('click', () => {
      if (!matrix) return;
      matrix = matrix[0].map((_, colIndex) => matrix.map(row => row[colIndex]).reverse());
      [rows, cols] = [cols, rows];
      document.getElementById('matrixSizeBadge').textContent = `${rows}x${cols}`;
      document.getElementById('rowInput').max = rows - 1;
      document.getElementById('colInput').max = cols - 1;
      addHistory('Rotate', 'Matrix rotated 90°');
      renderMatrix();
    });

    renderHistory2D();

    const infoCol = document.getElementById('infoColumn');
    infoCol.innerHTML = this.getInfoPanel('2d', {
      description: 'A 2D array (matrix) is a collection of elements arranged in rows and columns, stored in row-major or column-major order.',
      operations: ['Access [i][j]: O(1)', 'Row/Column traversal: O(n)', 'Search: O(rows×cols)'],
      timeComplexity: 'Access O(1), Search O(rows×cols)',
      spaceComplexity: 'O(rows × cols)',
      applications: ['Image processing', 'Games (chess, tic-tac-toe)', 'Spreadsheet data', 'Graph representation'],
      advantages: ['Intuitive 2D data organization', 'Efficient element access', 'Memory contiguous'],
      disadvantages: ['Fixed dimensions', 'Memory waste if sparse', 'Resizing expensive']
    });
  }

  renderMultiArray() {
    const visCol = document.getElementById('visualizationColumn');
    this.history = [];

    let dims = [0, 0, 0];
    let data = null;
    let currentLayer = 0;

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Multi-Dimensional Array Visualization</h2>
          <span class="badge badge-primary" id="multiDimsBadge">Not Created</span>
        </div>
        <div class="card-content">
          <div class="card mb-4" style="padding: var(--space-4); background: var(--surface-glass);">
            <h4 style="font-size: 0.875rem; font-weight: 600; margin-bottom: var(--space-3); color: var(--text-primary);">Define Dimensions</h4>
            <div class="controls-panel">
              <div class="control-group">
                <label class="control-label">Dim 0 (X)</label>
                <input type="number" class="input input-sm" id="dim0Input" min="1" max="6" value="3">
              </div>
              <div class="control-group">
                <label class="control-label">Dim 1 (Y)</label>
                <input type="number" class="input input-sm" id="dim1Input" min="1" max="6" value="3">
              </div>
              <div class="control-group">
                <label class="control-label">Dim 2 (Z)</label>
                <input type="number" class="input input-sm" id="dim2Input" min="1" max="6" value="3">
              </div>
              <button class="btn btn-primary" id="createMultiBtn">Create Array</button>
            </div>
          </div>

          <div class="visualization-container" style="min-height: 300px;">
            <div id="multiVis" style="padding: var(--space-4); text-align: center;">
              <div style="color: var(--text-tertiary); padding: var(--space-8);">Define dimensions and click "Create Array"</div>
            </div>
          </div>

          <div id="multiControls" style="display: none;">
            <div class="controls-panel">
              <div class="control-group">
                <label class="control-label">View Layer</label>
                <select class="input" id="layerSelect"></select>
              </div>
            </div>

            <div class="controls-panel mt-2">
              <div class="control-group">
                <label class="control-label">Index [x][y][z]</label>
                <input type="text" class="input" id="multiIndex" value="0,0,0" style="width: 80px;">
              </div>
              <div class="control-group">
                <label class="control-label">Value</label>
                <input type="number" class="input" id="multiValue" value="50">
              </div>
              <button class="btn btn-primary" id="updateMultiBtn">Update</button>
              <button class="btn btn-secondary" id="searchMultiBtn">Search</button>
            </div>

            <div class="controls-panel mt-2">
              <button class="btn btn-secondary btn-sm" id="randomMultiBtn">Randomize</button>
            </div>

            <div class="mt-4" style="padding: var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md);">
              <strong style="color: var(--text-primary);">Memory Layout:</strong>
              <p style="color: var(--text-secondary); font-size: 0.875rem; margin-top: var(--space-2);">
                Multi-dimensional arrays are stored in contiguous memory using row-major order. For a 3D array A[d0][d1][d2], element A[i][j][k] is at offset:
                <code style="font-family: var(--font-mono); background: var(--surface-card); padding: 2px var(--space-2); border-radius: var(--radius-sm);">
                  (i × d1 × d2) + (j × d2) + k
                </code>
              </p>
            </div>
          </div>

          <div class="card mt-4">
            <div class="card-header">
              <h3 class="card-title">Operation History</h3>
            </div>
            <div class="card-content">
              <div id="historyPanelMulti" class="history-panel"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderHistoryMulti();
    };

    const renderHistoryMulti = () => {
      const panel = document.getElementById('historyPanelMulti');
      if (!panel) return;
      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center; padding: var(--space-4);">No operations yet</div>';
        return;
      }

      panel.innerHTML = this.history.slice(0, 10).map(item => `
        <div class="history-item">
          <div class="history-icon">${item.action[0]}</div>
          <div class="history-content">
            <div class="history-action">${item.action}</div>
            <div class="history-details">${item.details}</div>
          </div>
        </div>
      `).join('');
    };

    const create3DArray = (d0, d1, d2) => {
      return Array.from({ length: d0 }, () =>
        Array.from({ length: d1 }, () =>
          Array.from({ length: d2 }, () => Math.floor(Math.random() * 100))
        )
      );
    };

    const renderLayer = () => {
      const container = document.getElementById('multiVis');
      if (!data) {
        container.innerHTML = '<div style="color: var(--text-tertiary); padding: var(--space-8);">Array not created</div>';
        return;
      }

      const layer = parseInt(document.getElementById('layerSelect').value) || 0;

      let html = `
        <div style="text-align: center; margin-bottom: var(--space-4);">
          <span style="color: var(--text-tertiary);">Layer [${layer}] of ${dims[0]}</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 2px; align-items: center;">
      `;

      for (let i = 0; i < dims[1]; i++) {
        html += '<div style="display: flex; gap: 2px;">';
        for (let j = 0; j < dims[2]; j++) {
          const val = data[layer][i][j];
          html += `
            <div class="grid-cell" style="width: 60px; height: 60px; background: var(--surface-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); font-family: var(--font-mono); display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer;"
                 data-layer="${layer}" data-row="${i}" data-col="${j}">
              <span style="font-size: 0.65rem; color: var(--text-tertiary);">[${layer}][${i}][${j}]</span>
              <span style="font-size: 1rem;">${val}</span>
            </div>
          `;
        }
        html += '</div>';
      }

      html += '</div>';
      container.innerHTML = html;

      // Add click handlers
      container.querySelectorAll('.grid-cell').forEach(cell => {
        cell.addEventListener('click', () => {
          const l = cell.dataset.layer;
          const r = cell.dataset.row;
          const c = cell.dataset.col;
          document.getElementById('multiIndex').value = `${l},${r},${c}`;
          document.getElementById('multiValue').value = data[l][r][c];
        });
      });
    };

    const createMultiArray = () => {
      dims = [
        parseInt(document.getElementById('dim0Input').value) || 3,
        parseInt(document.getElementById('dim1Input').value) || 3,
        parseInt(document.getElementById('dim2Input').value) || 3
      ];

      dims = dims.map(d => Math.max(1, Math.min(6, d)));

      data = create3DArray(dims[0], dims[1], dims[2]);

      document.getElementById('multiDimsBadge').textContent = `${dims[0]}x${dims[1]}x${dims[2]}`;
      document.getElementById('multiControls').style.display = 'block';

      // Populate layer select
      const layerSelect = document.getElementById('layerSelect');
      layerSelect.innerHTML = dims[0] > 0 ?
        Array.from({ length: dims[0] }, (_, i) => `<option value="${i}">Layer ${i}</option>`).join('')
        : '';

      currentLayer = 0;
      addHistory('Create', `Created ${dims[0]}x${dims[1]}x${dims[2]} array`);
      renderLayer();
    };

    document.getElementById('createMultiBtn').addEventListener('click', createMultiArray);
    document.getElementById('layerSelect')?.addEventListener('change', renderLayer);

    document.getElementById('randomMultiBtn').addEventListener('click', () => {
      if (!data) return;
      for (let i = 0; i < dims[0]; i++) {
        for (let j = 0; j < dims[1]; j++) {
          for (let k = 0; k < dims[2]; k++) {
            data[i][j][k] = Math.floor(Math.random() * 100);
          }
        }
      }
      addHistory('Randomize', 'Array randomized');
      renderLayer();
    });

    document.getElementById('updateMultiBtn').addEventListener('click', () => {
      if (!data) return;
      const indices = document.getElementById('multiIndex').value.split(',').map(Number);
      const value = parseInt(document.getElementById('multiValue').value);

      if (indices.length === 3 && indices.every((v, i) => v >= 0 && v < dims[i])) {
        const oldValue = data[indices[0]][indices[1]][indices[2]];
        data[indices[0]][indices[1]][indices[2]] = value;
        document.getElementById('layerSelect').value = indices[0];
        addHistory('Update', `Changed [${indices.join('][')}] from ${oldValue} to ${value}`);
        renderLayer();
      } else {
        this.app.showNotification('Invalid indices', 'error');
      }
    });

    document.getElementById('searchMultiBtn').addEventListener('click', async () => {
      if (!data) return;
      const value = parseInt(document.getElementById('multiValue').value);
      addHistory('Search', `Searching for ${value}`);

      for (let l = 0; l < dims[0]; l++) {
        for (let i = 0; i < dims[1]; i++) {
          for (let j = 0; j < dims[2]; j++) {
            document.getElementById('layerSelect').value = l;
            renderLayer();

            // Highlight current cell
            const cells = document.querySelectorAll('.grid-cell');
            cells.forEach(cell => cell.style.background = 'var(--surface-card)');
            const currentCell = Array.from(cells).find(c =>
              c.dataset.layer == l && c.dataset.row == i && c.dataset.col == j
            );
            if (currentCell) currentCell.style.background = 'var(--accent-500)';

            await this.delay(this.animationSpeed / 3);

            if (data[l][i][j] === value) {
              this.app.showNotification(`Found ${value} at [${l}][${i}][${j}]`, 'success');
              addHistory('Found', `${value} found at [${l}][${i}][${j}]`);
              renderLayer();
              return;
            }
          }
        }
      }

      this.app.showNotification(`${value} not found`, 'warning');
      addHistory('Not Found', `${value} not in array`);
      renderLayer();
    });

    renderHistoryMulti();

    const infoCol = document.getElementById('infoColumn');
    infoCol.innerHTML = this.getInfoPanel('multi', {
      description: 'Multi-dimensional arrays extend 2D arrays to 3 or more dimensions, useful for complex data like 3D graphics, scientific simulations, etc.',
      operations: ['Access by indices: O(1)', 'Traversal: O(n^d)', 'Memory calculation'],
      timeComplexity: 'Access O(1), Traversal O(product of dimensions)',
      spaceComplexity: 'O(product of dimensions)',
      applications: ['3D graphics', 'Scientific computing', 'Video games', 'MRI/CT scans', 'Tensors in ML'],
      advantages: ['Natural representation for multi-dimensional data', 'Contiguous memory', 'Fast access'],
      disadvantages: ['Memory grows exponentially', 'Cache inefficiency at high dimensions', 'Complex indexing']
    });
  }

  updateSpeedSlider() {
    setTimeout(() => {
      const slider = document.getElementById('speedSlider');
      if (slider) {
        slider.addEventListener('input', (e) => {
          this.animationSpeed = 2000 - parseInt(e.target.value);
          e.target.nextElementSibling.textContent = `${this.animationSpeed}ms`;
        });
      }
    }, 100);
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  getInfoPanel(type, info) {
    return `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Theory & Properties</h2>
        </div>
        <div class="card-content">
          <div class="theory-section">
            <h4 class="theory-title">Description</h4>
            <p class="theory-content">${info.description}</p>
          </div>

          <div class="theory-section">
            <h4 class="theory-title">Complexity</h4>
            <div class="complexity-grid">
              <div class="complexity-item">
                <div class="complexity-label">Time</div>
                <div class="complexity-value">${info.timeComplexity}</div>
              </div>
              <div class="complexity-item">
                <div class="complexity-label">Space</div>
                <div class="complexity-value">${info.spaceComplexity}</div>
              </div>
            </div>
          </div>

          <div class="theory-section">
            <h4 class="theory-title">Operations</h4>
            <ul class="list-disc">
              ${info.operations.map(op => `<li>${op}</li>`).join('')}
            </ul>
          </div>

          <div class="theory-section">
            <h4 class="theory-title">Applications</h4>
            <ul class="list-disc">
              ${info.applications.map(app => `<li>${app}</li>`).join('')}
            </ul>
          </div>

          <div class="theory-section">
            <h4 class="theory-title" style="color: var(--success-500);">Advantages</h4>
            <ul class="list-disc">
              ${info.advantages.map(adv => `<li>${adv}</li>`).join('')}
            </ul>
          </div>

          <div class="theory-section">
            <h4 class="theory-title" style="color: var(--error-500);">Disadvantages</h4>
            <ul class="list-disc">
              ${info.disadvantages.map(dis => `<li>${dis}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
  }
}
