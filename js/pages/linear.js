// Linear Structures Page - Stack, Queues, Deque, Linked Lists
export class LinearPage {
  constructor(app) {
    this.app = app;
    this.currentSection = 'stack';
    this.history = [];
    this.animationSpeed = 500;
  }

  render(section = 'stack') {
    this.currentSection = section;
    this.history = [];
    const content = document.getElementById('contentArea');

    content.innerHTML = `
      <div class="page-container fade-in">
        <header class="page-header">
          <h1 class="page-title">Linear Data Structures</h1>
          <p class="page-description">
            Explore Stack, Queues, Deque, and Linked Lists with interactive visualizations
          </p>
        </header>

        <div class="tabs mb-4" id="linearTabs" style="flex-wrap: wrap;">
          <button class="tab ${section === 'stack' ? 'active' : ''}" data-tab="stack">Stack</button>
          <button class="tab ${section === 'queue' ? 'active' : ''}" data-tab="queue">Queue</button>
          <button class="tab ${section === 'circular-queue' ? 'active' : ''}" data-tab="circular-queue">Circular Queue</button>
          <button class="tab ${section === 'priority-queue' ? 'active' : ''}" data-tab="priority-queue">Priority Queue</button>
          <button class="tab ${section === 'deque' ? 'active' : ''}" data-tab="deque">Deque</button>
          <button class="tab ${section === 'singly-linked' ? 'active' : ''}" data-tab="singly-linked">Singly Linked</button>
          <button class="tab ${section === 'doubly-linked' ? 'active' : ''}" data-tab="doubly-linked">Doubly Linked</button>
          <button class="tab ${section === 'circular-linked' ? 'active' : ''}" data-tab="circular-linked">Circular Linked</button>
        </div>

        <div class="grid-2" id="mainContent">
          <div id="visualizationColumn"></div>
          <div id="infoColumn"></div>
        </div>
      </div>
    `;

    // Tab switching
    document.querySelectorAll('#linearTabs .tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#linearTabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.currentSection = tab.dataset.tab;
        this.history = [];
        this.renderSection(this.currentSection);
      });
    });

    this.renderSection(section);
  }

  // ===== STACK =====
  renderStack() {
    const visCol = document.getElementById('visualizationColumn');
    let stack = [];

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Stack Visualization</h2>
          <span class="badge badge-primary">LIFO</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="min-height: 400px; flex-direction: row; padding: var(--space-6);">
            <div style="flex: 1; display: flex; flex-direction: column; align-items: center;">
              <div style="font-size: 0.875rem; color: var(--text-tertiary); margin-bottom: var(--space-2);">TOP →</div>
              <div id="stackPointer" style="position: relative; width: 100%; max-width: 200px; margin-left: 220px;">
                <svg width="40" height="20" style="position: absolute; right: -50px;">
                  <path d="M0 10 L30 10 L25 3 M30 10 L25 17" stroke="var(--accent-500)" stroke-width="3" fill="none"/>
                </svg>
              </div>
              <div class="stack-frame" style="width: 200px; min-height: 300px; position: relative;">
                <div id="stackContainer" class="stack-container" style="position: absolute; bottom: 0; width: 100%;">
                  <div style="position: absolute; bottom: -30px; width: 100%; text-align: center; color: var(--text-tertiary); font-size: 0.75rem; border-top: 2px dashed var(--border-default); padding-top: var(--space-2);">
                    Stack Base
                  </div>
                </div>
              </div>
            </div>

            <div style="flex: 1; display: flex; flex-direction: column; gap: var(--space-4); padding: var(--space-4);">
              <div class="card" style="padding: var(--space-4); background: var(--surface-glass);">
                <div style="font-size: 0.75rem; color: var(--text-tertiary);">SIZE</div>
                <div id="stackSize" style="font-size: 2rem; font-weight: 700; color: var(--primary-400);">0</div>
              </div>
              <div class="card" style="padding: var(--space-4); background: var(--surface-glass);">
                <div style="font-size: 0.75rem; color: var(--text-tertiary);">TOP ELEMENT</div>
                <div id="topElement" style="font-size: 2rem; font-weight: 700; color: var(--secondary-400);">-</div>
              </div>
              <div class="card" style="padding: var(--space-4); background: var(--surface-glass);">
                <div style="font-size: 0.75rem; color: var(--text-tertiary);">PEEK</div>
                <div id="peekValue" style="font-family: var(--font-mono); color: var(--text-primary);">Stack is empty</div>
              </div>
            </div>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="text" class="input" id="stackValueInput" placeholder="Enter value">
            </div>
            <button class="btn btn-primary" id="pushBtn">Push</button>
            <button class="btn btn-danger" id="popBtn">Pop</button>
            <button class="btn btn-secondary" id="peekBtn">Peek</button>
            <button class="btn btn-secondary" id="clearStackBtn">Clear</button>
          </div>

          <div id="stackAlerts" class="mt-2"></div>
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

    const renderStack = () => {
      const container = document.getElementById('stackContainer');
      container.innerHTML = '';

      if (stack.length === 0) {
        container.innerHTML = '<div style="text-align: center; color: var(--text-tertiary); padding: var(--space-4);">Stack is empty</div>';
        document.getElementById('stackSize').textContent = '0';
        document.getElementById('topElement').textContent = '-';
        document.getElementById('peekValue').textContent = 'Stack is empty';
        return;
      }

      stack.forEach((val, idx) => {
        const el = document.createElement('div');
        el.className = 'stack-element';
        el.style.position = 'relative';
        el.style.background = idx === stack.length - 1 ? 'var(--gradient-primary)' : 'var(--primary-600)';
        el.innerHTML = val;

        if (idx === stack.length - 1) {
          el.innerHTML += '<div style="position: absolute; right: -60px; font-size: 0.75rem; color: var(--accent-500); font-weight: 600;">TOP</div>';
        }

        container.appendChild(el);
      });

      document.getElementById('stackSize').textContent = stack.length;
      document.getElementById('topElement').textContent = stack[stack.length - 1];
      document.getElementById('peekValue').textContent = `Element at top: ${stack[stack.length - 1]}`;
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

    renderStack();
    renderHistory();

    document.getElementById('pushBtn').addEventListener('click', () => {
      const value = document.getElementById('stackValueInput').value.trim();
      if (!value) {
        this.app.showNotification('Enter a value to push', 'warning');
        return;
      }
      if (stack.length >= 10) {
        this.app.showNotification('Stack Overflow! Max size reached', 'error');
        return;
      }
      stack.push(value);
      addHistory('Push', `Pushed "${value}" to stack. Size: ${stack.length}`);
      document.getElementById('stackValueInput').value = '';
      renderStack();
    });

    document.getElementById('popBtn').addEventListener('click', () => {
      if (stack.length === 0) {
        this.app.showNotification('Stack Underflow! Stack is empty', 'error');
        return;
      }
      const popped = stack.pop();
      addHistory('Pop', `Popped "${popped}" from stack. Size: ${stack.length}`);
      renderStack();
    });

    document.getElementById('peekBtn').addEventListener('click', () => {
      if (stack.length === 0) {
        this.app.showNotification('Stack is empty', 'warning');
        return;
      }
      this.app.showNotification(`Top element: ${stack[stack.length - 1]}`, 'info');
      addHistory('Peek', `Top element is "${stack[stack.length - 1]}"`);
    });

    document.getElementById('clearStackBtn').addEventListener('click', () => {
      stack = [];
      addHistory('Clear', 'Stack cleared');
      renderStack();
    });

    // Info panel
    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('stack', {
      description: 'A Stack is a LIFO (Last In, First Out) data structure. Elements are added and removed from the same end (top).',
      operations: ['Push: O(1)', 'Pop: O(1)', 'Peek/Top: O(1)', 'isEmpty: O(1)'],
      timeComplexity: 'All operations O(1)',
      spaceComplexity: 'O(n) for n elements',
      applications: ['Function call stack', 'Undo/Redo', 'Expression evaluation (postfix, prefix)', 'Backtracking', 'Syntax parsing'],
      advantages: ['Simple implementation', 'Fast operations O(1)', 'Efficient memory usage', 'Natural recursion support'],
      disadvantages: ['Random access not possible', 'Fixed size (array implementation)', 'Limited access to elements']
    });
  }

  // ===== QUEUE =====
  renderQueue() {
    const visCol = document.getElementById('visualizationColumn');
    let queue = [];

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Queue Visualization</h2>
          <span class="badge badge-primary">FIFO</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="min-height: 300px; flex-direction: column; padding: var(--space-6);">
            <div style="width: 100%; display: flex; flex-direction: column; align-items: center;">
              <div style="display: flex; align-items: center; gap: var(--space-4); margin-bottom: var(--space-4);">
                <div style="color: var(--accent-500); font-weight: 600;">FRONT →</div>
                <svg width="80" height="30">
                  <path d="M0 15 L60 15 M50 5 L60 15 L50 25" stroke="var(--accent-500)" stroke-width="3" fill="none"/>
                </svg>
                <div id="queueDisplay" class="queue-container" style="min-width: 400px; border: 2px solid var(--border-default); border-radius: var(--radius-md); min-height: 60px; padding: var(--space-2);"></div>
                <svg width="80" height="30">
                  <path d="M20 15 L70 15 M60 5 L70 15 L60 25" stroke="var(--primary-500)" stroke-width="3" fill="none"/>
                </svg>
                <div style="color: var(--primary-500); font-weight: 600;">← REAR</div>
              </div>

              <div style="display: flex; gap: var(--space-6); margin-top: var(--space-4);">
                <div class="card" style="padding: var(--space-3); background: var(--surface-glass);">
                  <div style="font-size: 0.7rem; color: var(--text-tertiary);">SIZE</div>
                  <div id="queueSize" style="font-size: 1.5rem; font-weight: 700; color: var(--primary-400);">0</div>
                </div>
                <div class="card" style="padding: var(--space-3); background: var(--surface-glass);">
                  <div style="font-size: 0.7rem; color: var(--text-tertiary);">FRONT</div>
                  <div id="frontValue" style="font-size: 1.5rem; font-weight: 700; color: var(--accent-500);">-</div>
                </div>
                <div class="card" style="padding: var(--space-3); background: var(--surface-glass);">
                  <div style="font-size: 0.7rem; color: var(--text-tertiary);">REAR</div>
                  <div id="rearValue" style="font-size: 1.5rem; font-weight: 700; color: var(--secondary-400);">-</div>
                </div>
              </div>
            </div>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="text" class="input" id="queueValueInput" placeholder="Enter value">
            </div>
            <button class="btn btn-primary" id="enqueueBtn">Enqueue</button>
            <button class="btn btn-danger" id="dequeueBtn">Dequeue</button>
            <button class="btn btn-secondary" id="frontBtn">Front</button>
            <button class="btn btn-secondary" id="clearQueueBtn">Clear</button>
          </div>

          <div id="queueAlerts" class="mt-2"></div>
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

    const renderQueueDisplay = () => {
      const container = document.getElementById('queueDisplay');
      container.innerHTML = '';

      if (queue.length === 0) {
        container.innerHTML = '<div style="color: var(--text-tertiary); text-align: center; padding: var(--space-4);">Queue is empty</div>';
        document.getElementById('queueSize').textContent = '0';
        document.getElementById('frontValue').textContent = '-';
        document.getElementById('rearValue').textContent = '-';
        return;
      }

      queue.forEach((val, idx) => {
        const el = document.createElement('div');
        el.className = 'queue-element';
        el.style.background = idx === 0 ? 'var(--accent-500)' : idx === queue.length - 1 ? 'var(--secondary-500)' : 'var(--primary-500)';
        el.innerHTML = val;
        container.appendChild(el);
      });

      document.getElementById('queueSize').textContent = queue.length;
      document.getElementById('frontValue').textContent = queue[0];
      document.getElementById('rearValue').textContent = queue[queue.length - 1];
    };

    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderHistory();
    };

    const renderHistory = () => {
      const panel = document.getElementById('historyPanel');
      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center;">No operations yet</div>';
        return;
      }
      panel.innerHTML = this.history.slice(0, 10).map(item => `
        <div class="history-item">
          <div class="history-icon ${item.action.toLowerCase()}">${item.action[0]}</div>
          <div class="history-content">
            <div class="history-action">${item.action}</div>
            <div class="history-details">${item.details}</div>
          </div>
        </div>
      `).join('');
    };

    renderQueueDisplay();
    renderHistory();

    document.getElementById('enqueueBtn').addEventListener('click', () => {
      const value = document.getElementById('queueValueInput').value.trim();
      if (!value) {
        this.app.showNotification('Enter a value', 'warning');
        return;
      }
      queue.push(value);
      addHistory('Enqueue', `Added "${value}". Size: ${queue.length}`);
      document.getElementById('queueValueInput').value = '';
      renderQueueDisplay();
    });

    document.getElementById('dequeueBtn').addEventListener('click', () => {
      if (queue.length === 0) {
        this.app.showNotification('Queue Underflow! Queue is empty', 'error');
        return;
      }
      const removed = queue.shift();
      addHistory('Dequeue', `Removed "${removed}". Size: ${queue.length}`);
      renderQueueDisplay();
    });

    document.getElementById('frontBtn').addEventListener('click', () => {
      if (queue.length === 0) {
        this.app.showNotification('Queue is empty', 'warning');
        return;
      }
      this.app.showNotification(`Front element: ${queue[0]}`, 'info');
    });

    document.getElementById('clearQueueBtn').addEventListener('click', () => {
      queue = [];
      addHistory('Clear', 'Queue cleared');
      renderQueueDisplay();
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('queue', {
      description: 'A Queue is a FIFO (First In, First Out) data structure. Elements are added at the rear and removed from the front.',
      operations: ['Enqueue: O(1)', 'Dequeue: O(1)', 'Front/Peek: O(1)', 'isEmpty: O(1)'],
      timeComplexity: 'All operations O(1)',
      spaceComplexity: 'O(n) for n elements',
      applications: ['CPU scheduling', 'Printer queue', 'Breadth-First Search', 'Buffering', 'Message queues'],
      advantages: ['Fair ordering (FIFO)', 'Fast operations O(1)', 'Simple implementation'],
      disadvantages: ['Random access not possible', 'Fixed size (array implementation)', 'Middle access needs traversal']
    });
  }

  // ===== CIRCULAR QUEUE =====
  renderCircularQueue() {
    const visCol = document.getElementById('visualizationColumn');
    const capacity = 8;
    let front = -1;
    let rear = -1;
    let queue = new Array(capacity).fill(null);

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Circular Queue Visualization</h2>
          <span class="badge badge-primary">Capacity: ${capacity}</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="min-height: 350px; flex-direction: column; padding: var(--space-6);">
            <svg id="circularQueueSvg" width="350" height="350" viewBox="0 0 350 350"></svg>
          </div>

          <div style="display: flex; gap: var(--space-4); justify-content: center; margin-top: var(--space-4);">
            <div class="card" style="padding: var(--space-3); background: var(--surface-glass);">
              <div style="font-size: 0.7rem; color: var(--text-tertiary);">FRONT</div>
              <div id="cqFront" style="font-family: var(--font-mono); font-weight: 600; color: var(--accent-500);">-1</div>
            </div>
            <div class="card" style="padding: var(--space-3); background: var(--surface-glass);">
              <div style="font-size: 0.7rem; color: var(--text-tertiary);">REAR</div>
              <div id="cqRear" style="font-family: var(--font-mono); font-weight: 600; color: var(--secondary-400);">-1</div>
            </div>
            <div class="card" style="padding: var(--space-3); background: var(--surface-glass);">
              <div style="font-size: 0.7rem; color: var(--text-tertiary);">SIZE</div>
              <div id="cqSize" style="font-family: var(--font-mono); font-weight: 600; color: var(--primary-400);">0</div>
            </div>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="text" class="input" id="cqValueInput" placeholder="Enter value">
            </div>
            <button class="btn btn-primary" id="cqEnqueueBtn">Enqueue</button>
            <button class="btn btn-danger" id="cqDequeueBtn">Dequeue</button>
            <button class="btn btn-secondary" id="cqClearBtn">Clear</button>
          </div>

          <div id="cqAlerts" class="mt-2"></div>
          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    const renderCircularQueue = () => {
      const svg = document.getElementById('circularQueueSvg');
      const cx = 175, cy = 175, r = 120;
      let circleHtml = '';

      // Draw slots
      for (let i = 0; i < capacity; i++) {
        const angle = (i * 360 / capacity - 90) * Math.PI / 180;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);

        const isFront = i === front;
        const isRear = i === rear;
        let fillColor = 'var(--neutral-700)';
        if (queue[i] !== null) fillColor = 'var(--primary-500)';
        if (isFront) fillColor = 'var(--accent-500)';
        if (isRear && !isFront) fillColor = 'var(--secondary-500)';

        circleHtml += `
          <circle cx="${x}" cy="${y}" r="30" fill="${fillColor}" stroke="var(--border-default)" stroke-width="2"/>
          <text x="${x}" y="${y - 5}" text-anchor="middle" fill="white" font-family="var(--font-mono)" font-size="14">
            ${queue[i] !== null ? queue[i] : ''}
          </text>
          <text x="${x}" y="${y + 15}" text-anchor="middle" fill="var(--text-tertiary)" font-size="10">
            [${i}]
          </text>
          ${isFront ? `<text x="${x}" y="${y - 40}" text-anchor="middle" fill="var(--accent-500)" font-size="10">FRONT</text>` : ''}
          ${isRear ? `<text x="${x}" y="${y + 50}" text-anchor="middle" fill="var(--secondary-400)" font-size="10">REAR</text>` : ''}
        `;
      }

      svg.innerHTML = circleHtml;

      document.getElementById('cqFront').textContent = front;
      document.getElementById('cqRear').textContent = rear;
      document.getElementById('cqSize').textContent = queue.filter(x => x !== null).length;
    };

    const enqueue = (value) => {
      const size = queue.filter(x => x !== null).length;
      if (size === capacity) {
        this.app.showNotification('Queue Overflow!', 'error');
        return false;
      }

      if (front === -1) {
        front = 0;
        rear = 0;
      } else {
        rear = (rear + 1) % capacity;
      }
      queue[rear] = value;
      addHistory('Enqueue', `Added "${value}" at position ${rear}. Size: ${size + 1}`);
      return true;
    };

    const dequeue = () => {
      const size = queue.filter(x => x !== null).length;
      if (size === 0) {
        this.app.showNotification('Queue Underflow!', 'error');
        return null;
      }

      const value = queue[front];
      queue[front] = null;

      if (front === rear) {
        front = -1;
        rear = -1;
      } else {
        front = (front + 1) % capacity;
      }

      addHistory('Dequeue', `Removed "${value}" from position ${front === -1 ? 'empty' : front}. Size: ${size - 1}`);
      return value;
    };

    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderHistory();
    };

    const renderHistory = () => {
      const panel = document.getElementById('historyPanel');
      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center;">No operations yet</div>';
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

    renderCircularQueue();

    document.getElementById('cqEnqueueBtn').addEventListener('click', () => {
      const value = document.getElementById('cqValueInput').value.trim();
      if (!value) {
        this.app.showNotification('Enter a value', 'warning');
        return;
      }
      if (enqueue(value)) {
        document.getElementById('cqValueInput').value = '';
        renderCircularQueue();
      }
    });

    document.getElementById('cqDequeueBtn').addEventListener('click', () => {
      if (dequeue() !== null) {
        renderCircularQueue();
      }
    });

    document.getElementById('cqClearBtn').addEventListener('click', () => {
      queue = new Array(capacity).fill(null);
      front = -1;
      rear = -1;
      addHistory('Clear', 'Queue cleared');
      renderCircularQueue();
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('circular-queue', {
      description: 'A Circular Queue uses a fixed-size array and connects the end back to the beginning, making efficient use of space.',
      operations: ['Enqueue: O(1)', 'Dequeue: O(1)', 'Front/Rear: O(1)'],
      timeComplexity: 'All operations O(1)',
      spaceComplexity: 'O(n) - fixed capacity',
      applications: ['CPU scheduling', 'Memory management', 'Traffic systems', 'Round-robin scheduling'],
      advantages: ['Efficient memory reuse', 'No shifting needed', 'Fixed predictable size'],
      disadvantages: ['Fixed capacity', 'Complex empty/full detection', 'Wasted if underutilized']
    });
  }

  // ===== PRIORITY QUEUE =====
  renderPriorityQueue() {
    const visCol = document.getElementById('visualizationColumn');
    let priorities = [];
    let values = [];

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Priority Queue Visualization</h2>
          <span class="badge badge-primary">Min-Heap</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="min-height: 350px; flex-direction: column; padding: var(--space-6);">
            <div id="pqTreeVisual"></div>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="text" class="input" id="pqValueInput" placeholder="Enter value">
            </div>
            <div class="control-group">
              <label class="control-label">Priority</label>
              <input type="number" class="input" id="pqPriorityInput" value="1" min="1" style="width: 60px;">
            </div>
            <button class="btn btn-primary" id="pqInsertBtn">Insert</button>
            <button class="btn btn-danger" id="pqExtractBtn">Extract Min</button>
            <button class="btn btn-secondary" id="pqPeekBtn">Peek</button>
          </div>

          <div id="pqAlerts" class="mt-2"></div>
          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    const renderPQ = () => {
      const visual = document.getElementById('pqTreeVisual');
      if (priorities.length === 0) {
        visual.innerHTML = '<div style="color: var(--text-tertiary); text-align: center;">Priority Queue is empty</div>';
        return;
      }

      // Heap array representation
      let html = '<div style="display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; margin-bottom: var(--space-4);">';
      priorities.forEach((p, i) => {
        html += `<div style="padding: var(--space-2) var(--space-3); background: ${i === 0 ? 'var(--accent-500)' : 'var(--primary-500)'}; color: white; border-radius: var(--radius-md); font-family: var(--font-mono);">
          ${values[i]}(${p})
        </div>`;
      });
      html += '</div>';

      // Tree visualization
      html += '<div style="text-align: center;"><svg width="100%" height="200" viewBox="0 0 600 200">';
      const nodeWidth = 50;
      const levels = Math.ceil(Math.log2(priorities.length + 1));

      for (let level = 0; level < levels; level++) {
        const startIdx = Math.pow(2, level) - 1;
        const nodesInLevel = Math.pow(2, level);
        const y = 30 + level * 50;
        const spacing = 600 / (nodesInLevel + 1);

        for (let j = 0; j < nodesInLevel && startIdx + j < priorities.length; j++) {
          const idx = startIdx + j;
          const x = spacing * (j + 1);

          // Draw edge to parent
          if (idx > 0) {
            const parentIdx = Math.floor((idx - 1) / 2);
            const parentLevel = Math.floor(Math.log2(parentIdx + 1));
            const parentNodesInLevel = Math.pow(2, parentLevel);
            const parentSpacing = 600 / (parentNodesInLevel + 1);
            const parentJ = parentIdx - (Math.pow(2, parentLevel) - 1);
            const parentX = parentSpacing * (parentJ + 1);
            const parentY = 30 + parentLevel * 50;

            html += `<line x1="${parentX}" y1="${parentY + 20}" x2="${x}" y2="${y - 15}" stroke="var(--border-default)" stroke-width="2"/>`;
          }

          html += `<circle cx="${x}" cy="${y}" r="20" fill="${idx === 0 ? 'var(--accent-500)' : 'var(--primary-500)'}"/>`;
          html += `<text x="${x}" y="${y + 5}" text-anchor="middle" fill="white" font-size="10" font-family="var(--font-mono)">${values[idx]}</text>`;
        }
      }
      html += '</svg></div>';

      visual.innerHTML = html;
    };

    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderHistory();
    };

    const renderHistory = () => {
      const panel = document.getElementById('historyPanel');
      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center;">No operations yet</div>';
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

    const insert = (value, priority) => {
      priorities.push(priority);
      values.push(value);

      // Heapify up
      let idx = priorities.length - 1;
      while (idx > 0) {
        const parent = Math.floor((idx - 1) / 2);
        if (priorities[idx] < priorities[parent]) {
          [priorities[idx], priorities[parent]] = [priorities[parent], priorities[idx]];
          [values[idx], values[parent]] = [values[parent], values[idx]];
          idx = parent;
        } else break;
      }
      addHistory('Insert', `Added "${value}" with priority ${priority}`);
    };

    const extractMin = () => {
      if (priorities.length === 0) {
        this.app.showNotification('Priority Queue is empty!', 'error');
        return;
      }

      const minVal = values[0];
      const minPriority = priorities[0];

      priorities[0] = priorities[priorities.length - 1];
      values[0] = values[values.length - 1];
      priorities.pop();
      values.pop();

      // Heapify down
      let idx = 0;
      while (true) {
        const left = 2 * idx + 1;
        const right = 2 * idx + 2;
        let smallest = idx;

        if (left < priorities.length && priorities[left] < priorities[smallest]) smallest = left;
        if (right < priorities.length && priorities[right] < priorities[smallest]) smallest = right;

        if (smallest !== idx) {
          [priorities[idx], priorities[smallest]] = [priorities[smallest], priorities[idx]];
          [values[idx], values[smallest]] = [values[smallest], values[idx]];
          idx = smallest;
        } else break;
      }

      addHistory('Extract', `Extracted "${minVal}" (priority ${minPriority})`);
    };

    renderPQ();
    renderHistory();

    document.getElementById('pqInsertBtn').addEventListener('click', () => {
      const value = document.getElementById('pqValueInput').value.trim();
      const priority = parseInt(document.getElementById('pqPriorityInput').value);
      if (!value) {
        this.app.showNotification('Enter a value', 'warning');
        return;
      }
      insert(value, priority);
      document.getElementById('pqValueInput').value = '';
      renderPQ();
    });

    document.getElementById('pqExtractBtn').addEventListener('click', () => {
      extractMin();
      renderPQ();
    });

    document.getElementById('pqPeekBtn').addEventListener('click', () => {
      if (priorities.length === 0) {
        this.app.showNotification('Priority Queue is empty', 'warning');
        return;
      }
      this.app.showNotification(`Min: ${values[0]} (priority ${priorities[0]})`, 'info');
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('priority-queue', {
      description: 'A Priority Queue serves elements by priority. Min-heap serves smallest priority first (common implementation).',
      operations: ['Insert: O(log n)', 'Extract-Min: O(log n)', 'Peek: O(1)'],
      timeComplexity: 'Insert/Extract O(log n), Peek O(1)',
      spaceComplexity: 'O(n)',
      applications: ['Dijkstra algorithm', 'Huffman coding', 'Task scheduling', 'Event simulation', 'A* search'],
      advantages: ['Efficient priority-based access', 'Fast extraction', 'Dynamic prioritization'],
      disadvantages: ['No random access', 'Heap operations overhead', 'Complex implementation']
    });
  }

  // ===== DEQUE =====
  renderDeque() {
    const visCol = document.getElementById('visualizationColumn');
    let deque = [];

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Deque (Double-Ended Queue) Visualization</h2>
          <span class="badge badge-primary">Front & Rear Operations</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="min-height: 250px; flex-direction: column; padding: var(--space-6);">
            <div style="display: flex; align-items: center; gap: var(--space-3);">
              <div style="color: var(--accent-500); font-weight: 600;">FRONT</div>
              <svg width="40" height="30">
                <path d="M20 5 L20 25 M10 15 L20 5 M30 15 L20 5" stroke="var(--accent-500)" stroke-width="3" fill="none"/>
              </svg>
              <div id="dequeDisplay" style="display: flex; gap: 4px; border: 2px solid var(--border-default); border-radius: var(--radius-md); padding: var(--space-3); min-height: 50px; min-width: 300px;"></div>
              <svg width="40" height="30">
                <path d="M20 5 L20 25 M10 15 L20 25 M30 15 L20 25" stroke="var(--primary-500)" stroke-width="3" fill="none"/>
              </svg>
              <div style="color: var(--primary-500); font-weight: 600;">REAR</div>
            </div>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="text" class="input" id="dequeValueInput" placeholder="Enter value">
            </div>
          </div>

          <div class="controls-panel mt-2">
            <button class="btn btn-primary" id="insertFrontBtn">Insert Front</button>
            <button class="btn btn-primary" id="insertRearBtn">Insert Rear</button>
            <button class="btn btn-danger" id="deleteFrontBtn">Delete Front</button>
            <button class="btn btn-danger" id="deleteRearBtn">Delete Rear</button>
          </div>

          <div id="dequeAlerts" class="mt-2"></div>
          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    const renderDeque = () => {
      const display = document.getElementById('dequeDisplay');
      if (deque.length === 0) {
        display.innerHTML = '<div style="color: var(--text-tertiary); text-align: center; width: 100%;">Deque is empty</div>';
        return;
      }

      display.innerHTML = deque.map((val, idx) => `
        <div style="padding: var(--space-2) var(--space-3); background: ${idx === 0 ? 'var(--accent-500)' : idx === deque.length - 1 ? 'var(--secondary-500)' : 'var(--primary-500)'}; color: white; border-radius: var(--radius-md); font-family: var(--font-mono);">
          ${val}
        </div>
      `).join('');
    };

    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderHistory();
    };

    const renderHistory = () => {
      const panel = document.getElementById('historyPanel');
      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center;">No operations yet</div>';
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

    renderDeque();
    renderHistory();

    document.getElementById('insertFrontBtn').addEventListener('click', () => {
      const value = document.getElementById('dequeValueInput').value.trim();
      if (!value) {
        this.app.showNotification('Enter a value', 'warning');
        return;
      }
      deque.unshift(value);
      addHistory('InsertFront', `Added "${value}" at front. Size: ${deque.length}`);
      document.getElementById('dequeValueInput').value = '';
      renderDeque();
    });

    document.getElementById('insertRearBtn').addEventListener('click', () => {
      const value = document.getElementById('dequeValueInput').value.trim();
      if (!value) {
        this.app.showNotification('Enter a value', 'warning');
        return;
      }
      deque.push(value);
      addHistory('InsertRear', `Added "${value}" at rear. Size: ${deque.length}`);
      document.getElementById('dequeValueInput').value = '';
      renderDeque();
    });

    document.getElementById('deleteFrontBtn').addEventListener('click', () => {
      if (deque.length === 0) {
        this.app.showNotification('Deque is empty!', 'error');
        return;
      }
      const removed = deque.shift();
      addHistory('DeleteFront', `Removed "${removed}" from front. Size: ${deque.length}`);
      renderDeque();
    });

    document.getElementById('deleteRearBtn').addEventListener('click', () => {
      if (deque.length === 0) {
        this.app.showNotification('Deque is empty!', 'error');
        return;
      }
      const removed = deque.pop();
      addHistory('DeleteRear', `Removed "${removed}" from rear. Size: ${deque.length}`);
      renderDeque();
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('deque', {
      description: 'A Deque (Double-Ended Queue) allows insertion and deletion at both front and rear ends.',
      operations: ['InsertFront/Rear: O(1)', 'DeleteFront/Rear: O(1)', 'GetFront/Rear: O(1)'],
      timeComplexity: 'All operations O(1)',
      spaceComplexity: 'O(n)',
      applications: ['Sliding window problems', 'Undo operations', 'Palindrome checker', 'Scheduling'],
      advantages: ['Flexible insertion/deletion', 'Fast operations O(1)', 'Versatile'],
      disadvantages: ['Complex implementation', 'More memory overhead', 'No priority support']
    });
  }

  // ===== SINGLY LINKED LIST =====
  renderSinglyLinkedList() {
    const visCol = document.getElementById('visualizationColumn');
    let head = null;
    let selected = null;

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Singly Linked List Visualization</h2>
          <span class="badge badge-primary">Node→Next</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="min-height: 200px; flex-direction: column; padding: var(--space-6); overflow-x: auto;">
            <div id="listDisplay" style="display: flex; align-items: center; min-width: max-content;"></div>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="text" class="input" id="nodeValueInput" placeholder="Enter value">
            </div>
            <div class="control-group">
              <label class="control-label">Position</label>
              <input type="number" class="input" id="positionInput" value="0" min="0" style="width: 60px;">
            </div>
          </div>

          <div class="controls-panel mt-2">
            <button class="btn btn-primary" id="insertHeadBtn">Insert Head</button>
            <button class="btn btn-primary" id="insertTailBtn">Insert Tail</button>
            <button class="btn btn-primary" id="insertAtBtn">Insert At</button>
            <button class="btn btn-danger" id="deleteHeadBtn">Delete Head</button>
            <button class="btn btn-danger" id="deleteTailBtn">Delete Tail</button>
            <button class="btn btn-danger" id="deleteAtBtn">Delete At</button>
          </div>

          <div class="controls-panel mt-2">
            <button class="btn btn-secondary" id="searchListBtn">Search</button>
            <button class="btn btn-secondary" id="traverseListBtn">Traverse</button>
            <button class="btn btn-secondary" id="reverseListBtn">Reverse</button>
          </div>

          <div id="listAlerts" class="mt-2"></div>
          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    const renderList = () => {
      const display = document.getElementById('listDisplay');

      if (!head) {
        display.innerHTML = '<div style="color: var(--text-tertiary);">List is empty</div>';
        return;
      }

      let html = '';
      let current = head;
      let idx = 0;

      while (current) {
        html += `
          <div class="list-node">
            <div class="node-box" style="border-color: ${selected === idx ? 'var(--accent-500)' : 'var(--primary-500)'}; border-width: 2px;">
              <div class="node-data">${current.data}</div>
              <div class="node-next">${current.next ? `→ ${current.next.data}` : 'NULL'}</div>
            </div>
          </div>
          ${current.next ? '<div class="node-arrow"></div>' : ''}
        `;
        current = current.next;
        idx++;
      }

      display.innerHTML = html;
    };

    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderHistory();
    };

    const renderHistory = () => {
      const panel = document.getElementById('historyPanel');
      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center;">No operations yet</div>';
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

    const createNode = (data) => ({ data, next: null });

    const insertHead = (data) => {
      const newNode = createNode(data);
      newNode.next = head;
      head = newNode;
      addHistory('Insert', `Added "${data}" at head`);
    };

    const insertTail = (data) => {
      const newNode = createNode(data);
      if (!head) {
        head = newNode;
      } else {
        let current = head;
        while (current.next) current = current.next;
        current.next = newNode;
      }
      addHistory('Insert', `Added "${data}" at tail`);
    };

    const insertAt = (data, pos) => {
      if (pos <= 0) {
        insertHead(data);
        return;
      }
      const newNode = createNode(data);
      let current = head;
      for (let i = 0; i < pos - 1 && current.next; i++) {
        current = current.next;
      }
      newNode.next = current.next;
      current.next = newNode;
      addHistory('Insert', `Added "${data}" at position ${pos}`);
    };

    const deleteHead = () => {
      if (!head) {
        this.app.showNotification('List is empty!', 'error');
        return;
      }
      const data = head.data;
      head = head.next;
      addHistory('Delete', `Removed "${data}" from head`);
    };

    const deleteTail = () => {
      if (!head) {
        this.app.showNotification('List is empty!', 'error');
        return;
      }
      if (!head.next) {
        const data = head.data;
        head = null;
        addHistory('Delete', `Removed "${data}" (only element)`);
        return;
      }
      let current = head;
      while (current.next.next) current = current.next;
      const data = current.next.data;
      current.next = null;
      addHistory('Delete', `Removed "${data}" from tail`);
    };

    const deleteAt = (pos) => {
      if (!head) {
        this.app.showNotification('List is empty!', 'error');
        return;
      }
      if (pos <= 0) {
        deleteHead();
        return;
      }
      let current = head;
      for (let i = 0; i < pos - 1 && current.next; i++) {
        current = current.next;
      }
      if (!current.next) {
        this.app.showNotification('Position out of bounds', 'error');
        return;
      }
      const data = current.next.data;
      current.next = current.next.next;
      addHistory('Delete', `Removed "${data}" at position ${pos}`);
    };

    const search = async (value) => {
      if (!head) {
        this.app.showNotification('List is empty', 'warning');
        return;
      }
      let current = head;
      let pos = 0;
      while (current) {
        selected = pos;
        renderList();
        await this.delay(this.animationSpeed);
        if (current.data == value) {
          this.app.showNotification(`Found "${value}" at position ${pos}`, 'success');
          addHistory('Search', `Found "${value}" at position ${pos}`);
          selected = -1;
          renderList();
          return;
        }
        current = current.next;
        pos++;
      }
      this.app.showNotification(`"${value}" not found`, 'warning');
      addHistory('Search', `"${value}" not found`);
      selected = -1;
      renderList();
    };

    const traverseList = async () => {
      if (!head) {
        this.app.showNotification('List is empty', 'warning');
        return;
      }
      let current = head;
      let pos = 0;
      while (current) {
        selected = pos;
        renderList();
        await this.delay(this.animationSpeed);
        current = current.next;
        pos++;
      }
      selected = -1;
      renderList();
      addHistory('Traverse', 'List traversed');
    };

    const reverseList = () => {
      if (!head) return;
      let prev = null, current = head, next = null;
      while (current) {
        next = current.next;
        current.next = prev;
        prev = current;
        current = next;
      }
      head = prev;
      addHistory('Reverse', 'List reversed');
      renderList();
    };

    renderList();
    renderHistory();

    document.getElementById('insertHeadBtn').addEventListener('click', () => {
      const value = document.getElementById('nodeValueInput').value.trim();
      if (!value) return;
      insertHead(value);
      document.getElementById('nodeValueInput').value = '';
      renderList();
    });

    document.getElementById('insertTailBtn').addEventListener('click', () => {
      const value = document.getElementById('nodeValueInput').value.trim();
      if (!value) return;
      insertTail(value);
      document.getElementById('nodeValueInput').value = '';
      renderList();
    });

    document.getElementById('insertAtBtn').addEventListener('click', () => {
      const value = document.getElementById('nodeValueInput').value.trim();
      const pos = parseInt(document.getElementById('positionInput').value);
      if (!value) return;
      insertAt(value, pos);
      document.getElementById('nodeValueInput').value = '';
      renderList();
    });

    document.getElementById('deleteHeadBtn').addEventListener('click', () => {
      deleteHead();
      renderList();
    });

    document.getElementById('deleteTailBtn').addEventListener('click', () => {
      deleteTail();
      renderList();
    });

    document.getElementById('deleteAtBtn').addEventListener('click', () => {
      const pos = parseInt(document.getElementById('positionInput').value);
      deleteAt(pos);
      renderList();
    });

    document.getElementById('searchListBtn').addEventListener('click', async () => {
      const value = document.getElementById('nodeValueInput').value.trim();
      if (!value) return;
      await search(value);
    });

    document.getElementById('traverseListBtn').addEventListener('click', traverseList);

    document.getElementById('reverseListBtn').addEventListener('click', reverseList);

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('singly-linked', {
      description: 'A Singly Linked List is a linear data structure where each node points to the next node. Dynamic size and efficient insertion/deletion.',
      operations: ['Insert: O(1) at head, O(n) at tail', 'Delete: O(1) at head, O(n) at tail', 'Search: O(n)', 'Traverse: O(n)'],
      timeComplexity: 'Insert/Delete at head O(1), others O(n)',
      spaceComplexity: 'O(n) for n nodes + pointer overhead',
      applications: ['Dynamic data storage', 'Undo functionality', 'Memory allocation', 'Adjacency lists'],
      advantages: ['Dynamic size', 'Efficient insertion/deletion', 'No memory waste', 'Flexible positioning'],
      disadvantages: ['No random access', 'Sequential access only', 'Extra pointer memory', 'Cache unfriendly']
    });
  }

  // ===== DOUBLY LINKED LIST =====
  renderDoublyLinkedList() {
    const visCol = document.getElementById('visualizationColumn');
    let head = null;
    let tail = null;

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Doubly Linked List Visualization</h2>
          <span class="badge badge-primary">Node↔Prev↔Next</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="min-height: 200px; flex-direction: column; padding: var(--space-6); overflow-x: auto;">
            <div id="dlistDisplay" style="display: flex; align-items: center; flex-direction: column; gap: var(--space-3);"></div>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="text" class="input" id="dnodeValueInput" placeholder="Enter value">
            </div>
          </div>

          <div class="controls-panel mt-2">
            <button class="btn btn-primary" id="dinsertHeadBtn">Insert Head</button>
            <button class="btn btn-primary" id="dinsertTailBtn">Insert Tail</button>
            <button class="btn btn-danger" id="ddeleteHeadBtn">Delete Head</button>
            <button class="btn btn-danger" id="ddeleteTailBtn">Delete Tail</button>
            <button class="btn btn-secondary" id="dtraverseFwdBtn">Traverse Forward</button>
            <button class="btn btn-secondary" id="dtraverseBwdBtn">Traverse Backward</button>
          </div>

          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    const renderDList = () => {
      const display = document.getElementById('dlistDisplay');
      if (!head) {
        display.innerHTML = '<div style="color: var(--text-tertiary);">List is empty</div>';
        return;
      }

      let html = '<div style="display: flex; align-items: center; gap: 4px;">';
      let current = head;

      while (current) {
        html += `
          <div style="display: flex; flex-direction: column; align-items: center;">
            <div style="font-size: 0.6rem; color: var(--text-tertiary);">prev: ${current.prev ? current.prev.data : 'null'}</div>
            <div style="display: flex; border: 2px solid var(--primary-500); border-radius: var(--radius-md); overflow: hidden; background: var(--surface-card);">
              <div style="padding: var(--space-2); background: var(--secondary-500); color: white; font-family: var(--font-mono);">${current.prev ? '←' : '∅'}</div>
              <div style="padding: var(--space-2); background: var(--gradient-primary); color: white; font-family: var(--font-mono); font-weight: 600; min-width: 50px; text-align: center;">${current.data}</div>
              <div style="padding: var(--space-2); background: var(--secondary-500); color: white; font-family: var(--font-mono);">${current.next ? '→' : '∅'}</div>
            </div>
            <div style="font-size: 0.6rem; color: var(--text-tertiary);">next: ${current.next ? current.next.data : 'null'}</div>
          </div>
        `;
        current = current.next;
      }
      html += '</div>';
      display.innerHTML = html;
    };

    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderHistory();
    };

    const renderHistory = () => {
      const panel = document.getElementById('historyPanel');
      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center;">No operations yet</div>';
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

    const createNode = (data) => ({ data, prev: null, next: null });

    const insertHead = (data) => {
      const newNode = createNode(data);
      if (!head) {
        head = tail = newNode;
      } else {
        newNode.next = head;
        head.prev = newNode;
        head = newNode;
      }
      addHistory('Insert', `Added "${data}" at head`);
    };

    const insertTail = (data) => {
      const newNode = createNode(data);
      if (!tail) {
        head = tail = newNode;
      } else {
        tail.next = newNode;
        newNode.prev = tail;
        tail = newNode;
      }
      addHistory('Insert', `Added "${data}" at tail`);
    };

    const deleteHead = () => {
      if (!head) {
        this.app.showNotification('List is empty!', 'error');
        return;
      }
      const data = head.data;
      head = head.next;
      if (head) head.prev = null;
      else tail = null;
      addHistory('Delete', `Removed "${data}" from head`);
    };

    const deleteTail = () => {
      if (!tail) {
        this.app.showNotification('List is empty!', 'error');
        return;
      }
      const data = tail.data;
      tail = tail.prev;
      if (tail) tail.next = null;
      else head = null;
      addHistory('Delete', `Removed "${data}" from tail`);
    };

    renderDList();
    renderHistory();

    document.getElementById('dinsertHeadBtn').addEventListener('click', () => {
      const value = document.getElementById('dnodeValueInput').value.trim();
      if (!value) return;
      insertHead(value);
      document.getElementById('dnodeValueInput').value = '';
      renderDList();
    });

    document.getElementById('dinsertTailBtn').addEventListener('click', () => {
      const value = document.getElementById('dnodeValueInput').value.trim();
      if (!value) return;
      insertTail(value);
      document.getElementById('dnodeValueInput').value = '';
      renderDList();
    });

    document.getElementById('ddeleteHeadBtn').addEventListener('click', () => {
      deleteHead();
      renderDList();
    });

    document.getElementById('ddeleteTailBtn').addEventListener('click', () => {
      deleteTail();
      renderDList();
    });

    document.getElementById('dtraverseFwdBtn').addEventListener('click', async () => {
      if (!head) return;
      let current = head;
      while (current) {
        this.app.showNotification(`Current: ${current.data}`, 'info');
        await this.delay(this.animationSpeed);
        current = current.next;
      }
      addHistory('Traverse', 'Forward traversal complete');
    });

    document.getElementById('dtraverseBwdBtn').addEventListener('click', async () => {
      if (!tail) return;
      let current = tail;
      while (current) {
        this.app.showNotification(`Current: ${current.data}`, 'info');
        await this.delay(this.animationSpeed);
        current = current.prev;
      }
      addHistory('Traverse', 'Backward traversal complete');
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('doubly-linked', {
      description: 'A Doubly Linked List has nodes with both next and prev pointers, enabling bidirectional traversal.',
      operations: ['Insert Head/Tail: O(1)', 'Delete Head/Tail: O(1)', 'Bidirectional traverse: O(n)'],
      timeComplexity: 'Insert/Delete O(1), Search O(n)',
      spaceComplexity: 'O(n) + 2 pointers per node',
      applications: ['Browser history', 'Undo/Redo', 'Text editors', 'Music playlists'],
      advantages: ['Bidirectional traversal', 'Delete without previous node', 'More flexible operations'],
      disadvantages: ['Extra pointer memory', 'More complex implementation', 'More links to maintain']
    });
  }

  // ===== CIRCULAR LINKED LIST =====
  renderCircularLinkedList() {
    const visCol = document.getElementById('visualizationColumn');
    let head = null;

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Circular Linked List Visualization</h2>
          <span class="badge badge-primary">Circular Node→Head</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="min-height: 300px; flex-direction: column; padding: var(--space-6);">
            <svg id="cllistSvg" width="100%" height="250" viewBox="0 0 500 250"></svg>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="text" class="input" id="cnodeValueInput" placeholder="Enter value">
            </div>
            <button class="btn btn-primary" id="cinsertBtn">Insert</button>
            <button class="btn btn-danger" id="cdeleteBtn">Delete</button>
            <button class="btn btn-secondary" id="cshowBtn">Show Circle</button>
          </div>

          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    const renderCircularList = () => {
      const svg = document.getElementById('cllistSvg');

      if (!head) {
        svg.innerHTML = '<text x="250" y="125" text-anchor="middle" fill="var(--text-tertiary)">List is empty</text>';
        return;
      }

      let html = '';
      const nodes = [];
      let current = head;

      // Count nodes and collect data
      do {
        nodes.push(current.data);
        current = current.next;
      } while (current !== head);

      const cx = 250, cy = 125, r = 80;
      const n = nodes.length;

      nodes.forEach((data, idx) => {
        const angle = (idx * 2 * Math.PI / n - Math.PI / 2);
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);

        // Edge to next
        const nextAngle = ((idx + 1) % n * 2 * Math.PI / n - Math.PI / 2);
        const nextX = cx + r * Math.cos(nextAngle);
        const nextY = cy + r * Math.sin(nextAngle);

        html += `<line x1="${x}" y1="${y}" x2="${nextX}" y2="${nextY}" stroke="var(--primary-500)" stroke-width="2"/>`;
        html += `<circle cx="${x}" cy="${y}" r="25" fill="${idx === 0 ? 'var(--accent-500)' : 'var(--primary-500)'}"/>`;
        html += `<text x="${x}" y="${y + 5}" text-anchor="middle" fill="white" font-family="var(--font-mono)">${data}</text>`;

        if (idx === 0) {
          html += `<text x="${x}" y="${y - 35}" text-anchor="middle" fill="var(--accent-500)" font-size="10">HEAD</text>`;
        }
      });

      svg.innerHTML = html;
    };

    const addHistory = (action, details) => {
      this.history.unshift({ action, details, time: new Date() });
      renderHistory();
    };

    const renderHistory = () => {
      const panel = document.getElementById('historyPanel');
      if (this.history.length === 0) {
        panel.innerHTML = '<div style="color: var(--text-tertiary); text-align: center;">No operations yet</div>';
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

    const createNode = (data) => ({ data, next: null });

    const insert = (data) => {
      const newNode = createNode(data);
      if (!head) {
        head = newNode;
        newNode.next = head;
      } else {
        newNode.next = head.next;
        head.next = newNode;
        [head.data, newNode.data] = [newNode.data, head.data];
      }
      addHistory('Insert', `Added "${data}"`);
    };

    const deleteNode = () => {
      if (!head) {
        this.app.showNotification('List is empty!', 'error');
        return;
      }
      if (head.next === head) {
        const data = head.data;
        head = null;
        addHistory('Delete', `Removed "${data}" (last node)`);
        return;
      }
      head.data = head.next.data;
      head.next = head.next.next;
      addHistory('Delete', `Removed a node`);
    };

    renderCircularList();
    renderHistory();

    document.getElementById('cinsertBtn').addEventListener('click', () => {
      const value = document.getElementById('cnodeValueInput').value.trim();
      if (!value) return;
      insert(value);
      document.getElementById('cnodeValueInput').value = '';
      renderCircularList();
    });

    document.getElementById('cdeleteBtn').addEventListener('click', () => {
      deleteNode();
      renderCircularList();
    });

    document.getElementById('cshowBtn').addEventListener('click', () => {
      if (!head) return;
      let current = head;
      let path = [];
      do {
        path.push(current.data);
        current = current.next;
      } while (current !== head);
      this.app.showNotification('Path: ' + path.join(' → ') + ' → (back to head)', 'info');
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('circular-linked', {
      description: 'A Circular Linked List forms a circle - the last node points back to the first node instead of null.',
      operations: ['Insert: O(1)', 'Delete: O(1)', 'Traverse: O(n)'],
      timeComplexity: 'Insert/Delete O(1), Traverse O(n)',
      spaceComplexity: 'O(n) + circular pointer',
      applications: ['CPU scheduling (round-robin)', 'Multiplayer games', 'Buffer management', 'Music playlists'],
      advantages: ['Endless traversal', 'Efficient queue implementation', 'No null terminator needed'],
      disadvantages: ['Infinite loops if not careful', 'Complex traversal end condition', 'More complex implementation']
    });
  }

  // Helper methods
  renderSection(section) {
    switch (section) {
      case 'stack': this.renderStack(); break;
      case 'queue': this.renderQueue(); break;
      case 'circular-queue': this.renderCircularQueue(); break;
      case 'priority-queue': this.renderPriorityQueue(); break;
      case 'deque': this.renderDeque(); break;
      case 'singly-linked': this.renderSinglyLinkedList(); break;
      case 'doubly-linked': this.renderDoublyLinkedList(); break;
      case 'circular-linked': this.renderCircularLinkedList(); break;
    }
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
