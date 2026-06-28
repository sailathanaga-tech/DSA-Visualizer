// Primitives Page - Integer, Float, Character
import { VisualizationBase } from '../components/visualization-base.js';

export class PrimitivesPage {
  constructor(app) {
    this.app = app;
    this.currentSection = 'integer';
    this.history = [];
  }

  render(section = 'integer') {
    this.currentSection = section;
    this.history = [];
    const content = document.getElementById('contentArea');

    content.innerHTML = `
      <div class="page-container fade-in">
        <header class="page-header">
          <h1 class="page-title">Primitive Data Types</h1>
          <p class="page-description">
            Explore the fundamental building blocks of data: Integer, Float, and Character types
          </p>
        </header>

        <div class="tabs mb-4" id="primitiveTabs">
          <button class="tab ${section === 'integer' ? 'active' : ''}" data-tab="integer">Integer</button>
          <button class="tab ${section === 'float' ? 'active' : ''}" data-tab="float">Float</button>
          <button class="tab ${section === 'character' ? 'active' : ''}" data-tab="character">Character</button>
        </div>

        <div class="grid-2" id="mainContent">
          <div id="visualizationColumn"></div>
          <div id="infoColumn"></div>
        </div>
      </div>
    `;

    // Setup tab switching
    document.querySelectorAll('#primitiveTabs .tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#primitiveTabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.history = [];
        this.renderSection(tab.dataset.tab);
      });
    });

    this.renderSection(section);
  }

  renderSection(section) {
    switch (section) {
      case 'integer':
        this.renderInteger();
        break;
      case 'float':
        this.renderFloat();
        break;
      case 'character':
        this.renderCharacter();
        break;
    }
  }

  renderInteger() {
    const visCol = document.getElementById('visualizationColumn');
    const infoCol = document.getElementById('infoColumn');

    let currentValue = 42;
    let bits = 32;

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Integer Visualization</h2>
          <span class="badge badge-primary" id="intBitsBadge">${bits}-bit</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" id="intVis" style="min-height: 250px;">
            <div class="flex flex-col items-center gap-4" style="padding: var(--space-8);">
              <div style="font-size: 0.875rem; color: var(--text-tertiary); padding: var(--space-2); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); background: var(--surface-glass);">
                Memory Address: <span class="memory-addr" style="font-family: var(--font-mono); color: var(--primary-400);">0x7FFE</span>
              </div>
              <div id="intValueDisplay" style="font-size: 4rem; font-weight: 700; font-family: var(--font-mono); background: var(--gradient-primary); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${currentValue}</div>
              <div id="binaryDisplay" style="font-family: var(--font-mono); font-size: 0.875rem; color: var(--text-secondary); padding: var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md);">
                ${this.toBinary(currentValue, bits)}
              </div>
            </div>
          </div>

          <div class="controls-panel">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="number" class="input" id="intValueInput" value="${currentValue}">
            </div>
            <div class="control-group">
              <label class="control-label">Bits</label>
              <select class="input" id="intBitsSelect">
                <option value="8" ${bits === 8 ? 'selected' : ''}>8-bit</option>
                <option value="16" ${bits === 16 ? 'selected' : ''}>16-bit</option>
                <option value="32" ${bits === 32 ? 'selected' : ''}>32-bit</option>
                <option value="64" ${bits === 64 ? 'selected' : ''}>64-bit</option>
              </select>
            </div>
            <button class="btn btn-primary" id="updateIntBtn">Update</button>
            <button class="btn btn-secondary" id="incrementBtn">+1</button>
            <button class="btn btn-secondary" id="decrementBtn">-1</button>
          </div>

          <div id="intAlerts" style="margin-top: var(--space-3);"></div>

          <div id="intStepExplanation" class="mt-3" style="padding: var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md); min-height: 40px;">
            <strong style="color: var(--text-tertiary);">Current State:</strong>
            <span id="intStateInfo" style="color: var(--text-secondary); font-family: var(--font-mono);"> Value: ${currentValue}, Bits: ${bits}, Binary: ${this.toBinary(currentValue, bits)}</span>
          </div>

          <div class="card-content mt-4">
            <div class="theory-section">
              <h4 class="theory-title">Operations</h4>
              <div class="controls-panel" style="flex-direction: column; align-items: stretch;">
                <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;">
                  <button class="btn btn-sm btn-secondary" data-op="/">Division ÷2</button>
                  <button class="btn btn-sm btn-secondary" data-op="*">Multiply ×2</button>
                  <button class="btn btn-sm btn-secondary" data-op="%">Modulo %</button>
                  <button class="btn btn-sm btn-secondary" data-op="<<">Left Shift</button>
                  <button class="btn btn-sm btn-secondary" data-op=">>">Right Shift</button>
                  <button class="btn btn-sm btn-secondary" data-op="~">Bitwise NOT</button>
                </div>
              </div>
            </div>
          </div>

          <div class="card mt-4">
            <div class="card-header">
              <h3 class="card-title">Operation History</h3>
            </div>
            <div class="card-content">
              <div id="intHistoryPanel" class="history-panel"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Add history function
    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderIntHistory();
    };

    const renderIntHistory = () => {
      const panel = document.getElementById('intHistoryPanel');
      if (!panel) return;

      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center; padding: var(--space-4);">No operations yet</div>';
        return;
      }

      panel.innerHTML = this.history.slice(0, 10).map(item => `
        <div class="history-item">
          <div class="history-icon update">${item.action[0]}</div>
          <div class="history-content">
            <div class="history-action">${item.action}</div>
            <div class="history-details">${item.details}</div>
          </div>
          <div class="history-time">${item.time.toLocaleTimeString()}</div>
        </div>
      `).join('');
    };

    // Event handlers
    const updateDisplay = (operationType = 'Update', extraDetails = '') => {
      const value = parseInt(document.getElementById('intValueInput').value) || 0;
      const selectedBits = parseInt(document.getElementById('intBitsSelect').value);
      const max = Math.pow(2, selectedBits - 1) - 1;
      const min = -Math.pow(2, selectedBits - 1);
      const alertsDiv = document.getElementById('intAlerts');

      // Update bits badge
      document.getElementById('intBitsBadge').textContent = `${selectedBits}-bit`;

      // Check for overflow
      if (value > max || value < min) {
        alertsDiv.innerHTML = `<div class="alert alert-warning">Overflow! Value ${value} exceeds ${selectedBits}-bit range [${min}, ${max}]</div>`;
      } else {
        alertsDiv.innerHTML = '';
      }

      // Update all displays
      document.getElementById('intValueDisplay').textContent = value;
      const binary = this.toBinary(value, selectedBits);
      document.getElementById('binaryDisplay').textContent = binary;

      // Update state explanation
      document.getElementById('intStateInfo').textContent = ` Value: ${value}, Bits: ${selectedBits}, Binary: ${binary}`;

      // Record in history
      const details = extraDetails || `Value set to ${value} (${selectedBits}-bit). Binary: ${binary}`;
      addHistory(operationType, details);

      currentValue = value;
      bits = selectedBits;
    };

    document.getElementById('updateIntBtn').addEventListener('click', () => updateDisplay('Update'));
    document.getElementById('intValueInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') updateDisplay('Update');
    });

    document.getElementById('incrementBtn').addEventListener('click', () => {
      const input = document.getElementById('intValueInput');
      const oldValue = parseInt(input.value) || 0;
      input.value = oldValue + 1;
      updateDisplay('Increment', `${oldValue} + 1 = ${input.value}`);
    });

    document.getElementById('decrementBtn').addEventListener('click', () => {
      const input = document.getElementById('intValueInput');
      const oldValue = parseInt(input.value) || 0;
      input.value = oldValue - 1;
      updateDisplay('Decrement', `${oldValue} - 1 = ${input.value}`);
    });

    document.getElementById('intBitsSelect').addEventListener('change', () => {
      updateDisplay('Change Bits', `Changed to ${document.getElementById('intBitsSelect').value}-bit representation`);
    });

    // Operation buttons
    document.querySelectorAll('[data-op]').forEach(btn => {
      btn.addEventListener('click', () => {
        const op = btn.dataset.op;
        let value = parseInt(document.getElementById('intValueInput').value) || 0;
        const oldValue = value;
        let opSymbol = '';
        switch (op) {
          case '/': value = Math.floor(value / 2); opSymbol = '÷2'; break;
          case '*': value = value * 2; opSymbol = '×2'; break;
          case '%': value = value % 2; opSymbol = '%2'; break;
          case '<<': value = value << 1; opSymbol = '<<'; break;
          case '>>': value = value >> 1; opSymbol = '>>'; break;
          case '~': value = ~value; opSymbol = '~'; break;
        }
        document.getElementById('intValueInput').value = value;
        updateDisplay(`Operation ${opSymbol}`, `${oldValue} ${opSymbol} = ${value}`);
      });
    });

    renderIntHistory();

    // Info panel
    infoCol.innerHTML = this.getInfoPanel('integer', {
      description: 'An integer is a whole number that can be positive, negative, or zero. Integers are stored as binary values in computer memory.',
      operations: ['Assignment', 'Arithmetic (+, -, *, /, %)', 'Bitwise (&, |, ^, ~, <<, >>)', 'Comparison'],
      timeComplexity: 'O(1) for all basic operations',
      spaceComplexity: 'O(1) - fixed size',
      applications: ['Counters', 'Array indices', 'Mathematical calculations', 'Memory addresses', 'Loop variables'],
      advantages: ['Fast arithmetic operations', 'Efficient memory usage', 'Precise values', 'Native hardware support'],
      disadvantages: ['Limited range', 'Integer overflow risk', 'No fractional values']
    });
  }

  renderFloat() {
    const visCol = document.getElementById('visualizationColumn');

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Float Visualization</h2>
          <span class="badge badge-primary">IEEE 754</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="min-height: 250px;">
            <div class="flex flex-col items-center gap-4" style="padding: var(--space-8);">
              <div style="font-size: 0.875rem; color: var(--text-tertiary); padding: var(--space-2); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); background: var(--surface-glass);">
                Memory Address: <span style="font-family: var(--font-mono); color: var(--primary-400);">0x8000</span>
              </div>
              <div id="floatDisplay" style="font-size: 3rem; font-weight: 700; font-family: var(--font-mono); background: var(--gradient-secondary); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">3.14159</div>
              <div id="floatScientific" style="font-size: 0.875rem; color: var(--text-secondary);">
                Scientific: 3.14159 × 10^0
              </div>
            </div>
          </div>

          <div class="controls-panel">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="number" step="any" class="input input-lg" id="floatValueInput" value="3.14159">
            </div>
            <div class="control-group">
              <label class="control-label">Precision</label>
              <select class="input" id="floatPrecSelect">
                <option value="single">Single (32-bit)</option>
                <option value="double" selected>Double (64-bit)</option>
              </select>
            </div>
            <button class="btn btn-primary" id="updateFloatBtn">Update</button>
          </div>

          <div class="card-content mt-4">
            <h4 style="font-size: 0.875rem; font-weight: 600; margin-bottom: var(--space-2);">IEEE 754 Representation</h4>
            <div id="ieeeRepresentation" style="display: flex; gap: 2px; flex-wrap: wrap; margin-top: var(--space-3);">
              <div style="padding: var(--space-2); background: var(--error-500); color: white; border-radius: var(--radius-sm); font-size: 0.75rem;">
                Sign: 0
              </div>
              <div style="padding: var(--space-2); background: var(--warning-500); color: white; border-radius: var(--radius-sm); font-size: 0.75rem;">
                Exponent: 8 bits
              </div>
              <div style="padding: var(--space-2); background: var(--success-500); color: white; border-radius: var(--radius-sm); font-size: 0.75rem; flex: 1;">
                Mantissa: 23 bits
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const updateFloat = () => {
      const value = parseFloat(document.getElementById('floatValueInput').value);
      if (isNaN(value)) return;

      document.getElementById('floatDisplay').textContent = value;
      const parts = value.toExponential(6).split('e');
      document.getElementById('floatScientific').textContent =
        `Scientific: ${parts[0]} × 10^${parts[1]}`;
    };

    document.getElementById('updateFloatBtn').addEventListener('click', updateFloat);
    document.getElementById('floatValueInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') updateFloat();
    });

    const infoCol = document.getElementById('infoColumn');
    infoCol.innerHTML = this.getInfoPanel('float', {
      description: 'A floating-point number represents real numbers with fractional parts. Uses IEEE 754 standard for storage.',
      operations: ['Assignment', 'Arithmetic (+, -, *, /)', 'Comparison', 'Rounding', 'Type conversion'],
      timeComplexity: 'O(1) for basic operations',
      spaceComplexity: 'O(1) - fixed size',
      applications: ['Scientific calculations', 'Graphics', 'Physics simulations', 'Financial computations'],
      advantages: ['Fractional values', 'Large range', 'Standard format', 'Hardware acceleration'],
      disadvantages: ['Precision errors', 'Rounding issues', 'Not exact for all decimals', 'Slower than integers']
    });
  }

  renderCharacter() {
    const visCol = document.getElementById('visualizationColumn');

    let currentChar = 'A';

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Character Visualization</h2>
          <span class="badge badge-primary">ASCII/Unicode</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="min-height: 250px;">
            <div class="flex flex-col items-center gap-4" style="padding: var(--space-8);">
              <div style="font-size: 6rem; font-weight: 700; background: var(--gradient-accent); -webkit-background-clip: text; -webkit-text-fill-color: transparent; line-height: 1;" id="charDisplay">${currentChar}</div>
              <div style="display: flex; gap: var(--space-4);">
                <div style="padding: var(--space-2) var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
                  <div style="font-size: 0.7rem; color: var(--text-tertiary);">ASCII</div>
                  <div style="font-family: var(--font-mono); font-weight: 600;" id="asciiDisplay">${currentChar.charCodeAt(0)}</div>
                </div>
                <div style="padding: var(--space-2) var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
                  <div style="font-size: 0.7rem; color: var(--text-tertiary);">Hex</div>
                  <div style="font-family: var(--font-mono); font-weight: 600;" id="hexDisplay">0x${currentChar.charCodeAt(0).toString(16).toUpperCase()}</div>
                </div>
                <div style="padding: var(--space-2) var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
                  <div style="font-size: 0.7rem; color: var(--text-tertiary);">Binary</div>
                  <div style="font-family: var(--font-mono); font-weight: 600;" id="binaryCharDisplay">${this.toBinary(currentChar.charCodeAt(0), 8)}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="controls-panel">
            <div class="control-group">
              <label class="control-label">Character</label>
              <input type="text" maxlength="1" class="input" style="width: 60px; text-align: center; font-size: 1.25rem;" id="charInput" value="${currentChar}">
            </div>
            <div class="control-group">
              <label class="control-label">ASCII Code</label>
              <input type="number" min="0" max="127" class="input" style="width: 80px;" id="asciiInput" value="${currentChar.charCodeAt(0)}">
            </div>
            <button class="btn btn-secondary" id="prevCharBtn">Prev</button>
            <button class="btn btn-secondary" id="nextCharBtn">Next</button>
          </div>

          <div class="mt-4">
            <h4 style="font-size: 0.875rem; font-weight: 600; margin-bottom: var(--space-2);">ASCII Table (Printable)</h4>
            <div id="asciiTable" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(40px, 1fr)); gap: 4px; max-height: 200px; overflow-y: auto;"></div>
          </div>
        </div>
      </div>
    `;

    const updateChar = (char) => {
      currentChar = char;
      document.getElementById('charDisplay').textContent = char;
      document.getElementById('charInput').value = char;
      document.getElementById('asciiDisplay').textContent = char.charCodeAt(0);
      document.getElementById('asciiInput').value = char.charCodeAt(0);
      document.getElementById('hexDisplay').textContent = '0x' + char.charCodeAt(0).toString(16).toUpperCase();
      document.getElementById('binaryCharDisplay').textContent = this.toBinary(char.charCodeAt(0), 8);

      // Highlight in table
      document.querySelectorAll('#asciiTable .ascii-cell').forEach(cell => {
        cell.style.background = cell.textContent === char ? 'var(--gradient-primary)' : 'var(--surface-glass)';
        cell.style.color = cell.textContent === char ? 'white' : 'var(--text-primary)';
      });
    };

    document.getElementById('charInput').addEventListener('input', (e) => {
      if (e.target.value) updateChar(e.target.value);
    });

    document.getElementById('asciiInput').addEventListener('input', (e) => {
      const code = parseInt(e.target.value) || 0;
      if (code >= 0 && code <= 127) {
        updateChar(String.fromCharCode(code));
      }
    });

    document.getElementById('prevCharBtn').addEventListener('click', () => {
      const newCode = Math.max(32, currentChar.charCodeAt(0) - 1);
      updateChar(String.fromCharCode(newCode));
    });

    document.getElementById('nextCharBtn').addEventListener('click', () => {
      const newCode = Math.min(126, currentChar.charCodeAt(0) + 1);
      updateChar(String.fromCharCode(newCode));
    });

    // Generate ASCII table
    const table = document.getElementById('asciiTable');
    for (let i = 32; i <= 126; i++) {
      const cell = document.createElement('div');
      cell.className = 'ascii-cell';
      cell.style.cssText = 'display: flex; align-items: center; justify-content: center; padding: var(--space-1); background: var(--surface-glass); border-radius: var(--radius-sm); font-size: 0.875rem; cursor: pointer; transition: all var(--transition-fast);';
      cell.textContent = String.fromCharCode(i);
      cell.title = `ASCII: ${i}`;
      cell.addEventListener('click', () => updateChar(String.fromCharCode(i)));
      table.appendChild(cell);
    }

    const infoCol = document.getElementById('infoColumn');
    infoCol.innerHTML = this.getInfoPanel('character', {
      description: 'A character represents a single text character, stored as a numeric code (ASCII or Unicode).',
      operations: ['Assignment', 'Comparison', 'Concatenation', 'Case conversion', 'Numeric conversion'],
      timeComplexity: 'O(1) for basic operations',
      spaceComplexity: 'O(1) - typically 1 byte (ASCII) or more (Unicode)',
      applications: ['Text processing', 'String manipulation', 'User input', 'File I/O', 'Protocol parsing'],
      advantages: ['Simple representation', 'Direct display', 'ASCII compatibility', 'Efficient storage'],
      disadvantages: ['Limited to single character', 'Encoding complexity for Unicode', 'Platform-dependent size']
    });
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

  toBinary(num, bits) {
    if (num < 0) {
      // Two's complement for negative numbers
      num = Math.pow(2, bits) + num;
    }
    return num.toString(2).padStart(bits, '0').match(/.{1,4}/g).join(' ');
  }
}
