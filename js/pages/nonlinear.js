// Non-Linear Structures Page - Trees and Graphs
export class NonLinearPage {
  constructor(app) {
    this.app = app;
    this.currentSection = 'binary-tree';
    this.history = [];
    this.animationSpeed = 500;
    this.visitedNodes = [];
    this.currentPath = [];
  }

  render(section = 'binary-tree') {
    this.currentSection = section;
    this.history = [];
    this.visitedNodes = [];
    const content = document.getElementById('contentArea');

    content.innerHTML = `
      <div class="page-container fade-in">
        <header class="page-header">
          <h1 class="page-title">Non-Linear Data Structures</h1>
          <p class="page-description">
            Explore Trees and Graphs with interactive visualizations
          </p>
        </header>

        <div class="tabs mb-4" id="nonlinearTabs" style="flex-wrap: wrap;">
          <button class="tab ${section === 'binary-tree' ? 'active' : ''}" data-tab="binary-tree">Binary Tree</button>
          <button class="tab ${section === 'bst' ? 'active' : ''}" data-tab="bst">BST</button>
          <button class="tab ${section === 'avl' ? 'active' : ''}" data-tab="avl">AVL Tree</button>
          <button class="tab ${section === 'heap' ? 'active' : ''}" data-tab="heap">Heap</button>
          <button class="tab ${section === 'graph-directed' ? 'active' : ''}" data-tab="graph-directed">Directed Graph</button>
          <button class="tab ${section === 'graph-undirected' ? 'active' : ''}" data-tab="graph-undirected">Undirected Graph</button>
          <button class="tab ${section === 'graph-weighted' ? 'active' : ''}" data-tab="graph-weighted">Weighted Graph</button>
        </div>

        <div class="grid-2" id="mainContent">
          <div id="visualizationColumn"></div>
          <div id="infoColumn"></div>
        </div>
      </div>
    `;

    document.querySelectorAll('#nonlinearTabs .tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#nonlinearTabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.currentSection = tab.dataset.tab;
        this.history = [];
        this.visitedNodes = [];
        this.renderSection(this.currentSection);
      });
    });

    this.renderSection(section);
  }

  // ===== BINARY TREE =====
  renderBinaryTree() {
    const visCol = document.getElementById('visualizationColumn');
    let nodes = [];
    let highlightNode = null;

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Binary Tree Visualization</h2>
          <span id="treeNodeCount" class="badge badge-primary">${nodes.length} nodes</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="height: 400px;">
            <svg id="treeSvg" width="100%" height="100%" viewBox="0 0 800 400"></svg>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="number" class="input" id="treeValueInput" value="${Math.floor(Math.random() * 100)}">
            </div>
            <button class="btn btn-primary" id="addRootBtn">Add Root</button>
            <button class="btn btn-primary" id="addLeftBtn">Add Left Child</button>
            <button class="btn btn-primary" id="addRightBtn">Add Right Child</button>
            <button class="btn btn-danger" id="deleteNodeBtn">Delete Node</button>
          </div>

          <div class="controls-panel mt-2">
            <button class="btn btn-secondary" id="preorderBtn">Preorder</button>
            <button class="btn btn-secondary" id="inorderBtn">Inorder</button>
            <button class="btn btn-secondary" id="postorderBtn">Postorder</button>
            <button class="btn btn-secondary" id="levelorderBtn">Level Order</button>
            <button class="btn btn-secondary" id="clearTreeBtn">Clear</button>
          </div>

          <div id="treeOutput" class="mt-3" style="padding: var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md); min-height: 50px;"></div>

          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    // Tree node class
    class TreeNode {
      constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
        this.x = 400;
        this.y = 50;
        this.id = Date.now() + Math.random();
      }
    }

    let root = null;
    let selectedNode = null;

    const countNodes = (node) => {
      if (!node) return 0;
      return 1 + countNodes(node.left) + countNodes(node.right);
    };

    const renderTree = () => {
      const svg = document.getElementById('treeSvg');
      if (!svg) return;
      if (!root) {
        svg.innerHTML = '<text x="400" y="200" text-anchor="middle" fill="var(--text-tertiary)">Tree is empty. Add a root node.</text>';
        const badge = document.getElementById('treeNodeCount');
        if (badge) badge.textContent = '0 nodes';
        return;
      }

      const totalNodes = countNodes(root);
      const badge = document.getElementById('treeNodeCount');
      if (badge) badge.textContent = `${totalNodes} nodes`;

      let html = '<defs><linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:var(--primary-500)"/><stop offset="100%" style="stop-color:var(--primary-600)"/></linearGradient></defs>';

      const NODE_RADIUS = 22;
      const LEVEL_GAP = 70;

      // Draw edges first
      const drawEdges = (node, x, y, spread) => {
        if (!node) return;
        const nextY = y + LEVEL_GAP;
        const nextSpread = spread / 2;

        if (node.left) {
          const leftX = x - nextSpread;
          const isVisited = this.visitedNodes.includes(node.left.id);
          const isPath = this.currentPath.includes(node.left.id);
          html += `<line x1="${x}" y1="${y + NODE_RADIUS}" x2="${leftX}" y2="${nextY - NODE_RADIUS}" stroke="${isPath ? 'var(--accent-500)' : isVisited ? 'var(--success-500)' : 'var(--border-default)'}" stroke-width="2"/>`;
          drawEdges(node.left, leftX, nextY, nextSpread);
        }

        if (node.right) {
          const rightX = x + nextSpread;
          const isVisited = this.visitedNodes.includes(node.right.id);
          const isPath = this.currentPath.includes(node.right.id);
          html += `<line x1="${x}" y1="${y + NODE_RADIUS}" x2="${rightX}" y2="${nextY - NODE_RADIUS}" stroke="${isPath ? 'var(--accent-500)' : isVisited ? 'var(--success-500)' : 'var(--border-default)'}" stroke-width="2"/>`;
          drawEdges(node.right, rightX, nextY, nextSpread);
        }
      };

      // Draw nodes
      const drawNodes = (node, x, y, spread) => {
        if (!node) return;

        const isSelected = selectedNode && selectedNode.id === node.id;
        const isVisited = this.visitedNodes.includes(node.id);
        let fillColor = 'url(#nodeGradient)';
        if (isSelected) fillColor = 'var(--warning-500)';
        else if (isVisited) fillColor = 'var(--success-500)';
        if (highlightNode === node.val) fillColor = 'var(--accent-500)';

        html += `<g class="tree-node" data-id="${node.id}">
          <circle cx="${x}" cy="${y}" r="${NODE_RADIUS}" fill="${fillColor}" stroke="${isSelected ? 'var(--accent-500)' : 'none'}" stroke-width="${isSelected ? '3' : '0'}" style="cursor:pointer;"/>`;
        if (isSelected) {
          html += `<circle cx="${x}" cy="${y}" r="${NODE_RADIUS + 4}" fill="none" stroke="var(--accent-500)" stroke-width="1" stroke-dasharray="4 2" opacity="0.6"/>`;
        }
        html += `<text x="${x}" y="${y + 5}" text-anchor="middle" fill="white" font-family="var(--font-mono)" font-weight="700" font-size="14" pointer-events="none">${node.val}</text>
        </g>`;

        const nextY = y + LEVEL_GAP;
        const nextSpread = spread / 2;

        if (node.left) drawNodes(node.left, x - nextSpread, nextY, nextSpread);
        if (node.right) drawNodes(node.right, x + nextSpread, nextY, nextSpread);
      };

      drawEdges(root, 400, 50, 180);
      drawNodes(root, 400, 50, 180);

      svg.innerHTML = html;
    };

    const findNodeById = (node, id) => {
      if (!node) return null;
      if (node.id === id) return node;
      return findNodeById(node.left, id) || findNodeById(node.right, id);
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

    // One-time click delegation on the SVG
    const svg = document.getElementById('treeSvg');
    if (svg) {
      svg.addEventListener('click', (e) => {
        const g = e.target.closest('.tree-node');
        if (!g) return;
        const id = parseFloat(g.dataset.id);
        selectedNode = findNodeById(root, id);
        renderTree();
      });
    }

    // Traversals
    const preorder = async (node, result = []) => {
      if (!node) return result;
      this.visitedNodes.push(node.id);
      highlightNode = node.val;
      renderTree();
      await this.delay(this.animationSpeed);
      result.push(node.val);
      await preorder(node.left, result);
      await preorder(node.right, result);
      return result;
    };

    const inorder = async (node, result = []) => {
      if (!node) return result;
      await inorder(node.left, result);
      this.visitedNodes.push(node.id);
      highlightNode = node.val;
      renderTree();
      await this.delay(this.animationSpeed);
      result.push(node.val);
      await inorder(node.right, result);
      return result;
    };

    const postorder = async (node, result = []) => {
      if (!node) return result;
      await postorder(node.left, result);
      await postorder(node.right, result);
      this.visitedNodes.push(node.id);
      highlightNode = node.val;
      renderTree();
      await this.delay(this.animationSpeed);
      result.push(node.val);
      return result;
    };

    const levelorder = async (node) => {
      if (!node) return [];
      const result = [];
      const queue = [node];
      while (queue.length > 0) {
        const current = queue.shift();
        this.visitedNodes.push(current.id);
        highlightNode = current.val;
        renderTree();
        await this.delay(this.animationSpeed);
        result.push(current.val);
        if (current.left) queue.push(current.left);
        if (current.right) queue.push(current.right);
      }
      return result;
    };

    renderTree();
    renderHistory();

    document.getElementById('addRootBtn').addEventListener('click', () => {
      if (root) {
        this.app.showNotification('Root already exists!', 'warning');
        return;
      }
      const val = parseInt(document.getElementById('treeValueInput').value);
      root = new TreeNode(val);
      selectedNode = root;
      addHistory('Add', `Added root ${val}`);
      renderTree();
    });

    document.getElementById('addLeftBtn').addEventListener('click', () => {
      if (!selectedNode) {
        this.app.showNotification('Select a node first!', 'warning');
        return;
      }
      if (selectedNode.left) {
        this.app.showNotification('Left child already exists!', 'warning');
        return;
      }
      const val = parseInt(document.getElementById('treeValueInput').value);
      selectedNode.left = new TreeNode(val);
      addHistory('Add', `Added ${val} as left child of ${selectedNode.val}`);
      renderTree();
    });

    document.getElementById('addRightBtn').addEventListener('click', () => {
      if (!selectedNode) {
        this.app.showNotification('Select a node first!', 'warning');
        return;
      }
      if (selectedNode.right) {
        this.app.showNotification('Right child already exists!', 'warning');
        return;
      }
      const val = parseInt(document.getElementById('treeValueInput').value);
      selectedNode.right = new TreeNode(val);
      addHistory('Add', `Added ${val} as right child of ${selectedNode.val}`);
      renderTree();
    });

    document.getElementById('deleteNodeBtn').addEventListener('click', () => {
      this.app.showNotification('Binary tree deletion requires manual removal of children', 'info');
    });

    document.getElementById('preorderBtn').addEventListener('click', async () => {
      this.visitedNodes = [];
      const output = document.getElementById('treeOutput');
      output.innerHTML = 'Traversing...';
      const result = await preorder(root);
      output.innerHTML = `<strong>Preorder:</strong> ${result.join(' → ')}`;
      addHistory('Traversal', `Preorder: ${result.join(' → ')}`);
      highlightNode = null;
      renderTree();
    });

    document.getElementById('inorderBtn').addEventListener('click', async () => {
      this.visitedNodes = [];
      const output = document.getElementById('treeOutput');
      output.innerHTML = 'Traversing...';
      const result = await inorder(root);
      output.innerHTML = `<strong>Inorder:</strong> ${result.join(' → ')}`;
      addHistory('Traversal', `Inorder: ${result.join(' → ')}`);
      highlightNode = null;
      renderTree();
    });

    document.getElementById('postorderBtn').addEventListener('click', async () => {
      this.visitedNodes = [];
      const output = document.getElementById('treeOutput');
      output.innerHTML = 'Traversing...';
      const result = await postorder(root);
      output.innerHTML = `<strong>Postorder:</strong> ${result.join(' → ')}`;
      addHistory('Traversal', `Postorder: ${result.join(' → ')}`);
      highlightNode = null;
      renderTree();
    });

    document.getElementById('levelorderBtn').addEventListener('click', async () => {
      this.visitedNodes = [];
      const output = document.getElementById('treeOutput');
      output.innerHTML = 'Traversing...';
      const result = await levelorder(root);
      output.innerHTML = `<strong>Level Order:</strong> ${result.join(' → ')}`;
      addHistory('Traversal', `Level Order: ${result.join(' → ')}`);
      highlightNode = null;
      renderTree();
    });

    document.getElementById('clearTreeBtn').addEventListener('click', () => {
      root = null;
      selectedNode = null;
      this.visitedNodes = [];
      addHistory('Clear', 'Tree cleared');
      renderTree();
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('binary-tree', {
      description: 'A Binary Tree is a hierarchical data structure where each node has at most two children (left and right).',
      operations: ['Insert: O(n) worst, O(log n) balanced', 'Delete: O(n)', 'Search: O(n)', 'Traversals: O(n)'],
      timeComplexity: 'Operations O(n) worst case, O(log n) balanced',
      spaceComplexity: 'O(n)',
      applications: ['Expression parsing', 'Huffman coding', 'Binary heap', 'File systems', 'Database indexing'],
      advantages: ['Efficient hierarchical representation', 'Fast search (balanced)', 'Flexible structure'],
      disadvantages: ['May become unbalanced', 'Complex deletion logic', 'Memory overhead for pointers']
    });
  }

  // ===== BST =====
  renderBST() {
    const visCol = document.getElementById('visualizationColumn');

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Binary Search Tree Visualization</h2>
          <span id="bstNodeCount" class="badge badge-primary">Sorted Binary Tree</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="height: 400px;">
            <svg id="bstSvg" width="100%" height="100%" viewBox="0 0 800 400"></svg>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="number" class="input" id="bstValueInput" value="${Math.floor(Math.random() * 100)}">
            </div>
            <button class="btn btn-primary" id="bstInsertBtn">Insert</button>
            <button class="btn btn-danger" id="bstDeleteBtn">Delete</button>
            <button class="btn btn-secondary" id="bstSearchBtn">Search</button>
            <button class="btn btn-secondary" id="bstRandomBtn">Random Tree</button>
          </div>

          <div class="controls-panel mt-2">
            <button class="btn btn-secondary" id="bstInorderBtn">Inorder (Sorted)</button>
            <button class="btn btn-secondary" id="bstMinBtn">Find Min</button>
            <button class="btn btn-secondary" id="bstMaxBtn">Find Max</button>
          </div>

          <div id="bstOutput" class="mt-3" style="padding: var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md); min-height: 40px;"></div>

          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    class BSTNode {
      constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
        this.id = Date.now() + Math.random();
      }
    }

    let root = null;
    this.visitedNodes = [];

    const countNodes = (node) => {
      if (!node) return 0;
      return 1 + countNodes(node.left) + countNodes(node.right);
    };

    const renderBST = () => {
      const svg = document.getElementById('bstSvg');
      if (!svg) return;
      const badge = document.getElementById('bstNodeCount');
      if (!root) {
        svg.innerHTML = '<text x="400" y="200" text-anchor="middle" fill="var(--text-tertiary)">BST is empty. Insert nodes.</text>';
        if (badge) badge.textContent = '0 nodes';
        return;
      }

      if (badge) badge.textContent = `${countNodes(root)} nodes`;

      let html = '<defs><linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#3b82f6"/><stop offset="100%" style="stop-color:#2563eb"/></linearGradient></defs>';

      const drawEdges = (node, x, y, spread) => {
        if (!node) return;
        const nextY = y + 70;
        const nextSpread = spread / 2;

        if (node.left) {
          const isVisited = this.visitedNodes.includes(node.left.id);
          html += `<line x1="${x}" y1="${y + 20}" x2="${x - nextSpread}" y2="${nextY - 20}" stroke="${isVisited ? 'var(--success-500)' : 'var(--border-default)'}" stroke-width="2"/>`;
          drawEdges(node.left, x - nextSpread, nextY, nextSpread);
        }

        if (node.right) {
          const isVisited = this.visitedNodes.includes(node.right.id);
          html += `<line x1="${x}" y1="${y + 20}" x2="${x + nextSpread}" y2="${nextY - 20}" stroke="${isVisited ? 'var(--success-500)' : 'var(--border-default)'}" stroke-width="2"/>`;
          drawEdges(node.right, x + nextSpread, nextY, nextSpread);
        }
      };

      const drawNodes = (node, x, y, spread) => {
        if (!node) return;

        const isVisited = this.visitedNodes.includes(node.id);
        let fillColor = 'url(#nodeGradient)';
        if (isVisited) fillColor = 'var(--success-500)';

        html += `<circle cx="${x}" cy="${y}" r="22" fill="${fillColor}" style="cursor:pointer"/>`;
        html += `<text x="${x}" y="${y + 5}" text-anchor="middle" fill="white" font-family="var(--font-mono)">${node.val}</text>`;

        const nextY = y + 70;
        const nextSpread = spread / 2;

        if (node.left) drawNodes(node.left, x - nextSpread, nextY, nextSpread);
        if (node.right) drawNodes(node.right, x + nextSpread, nextY, nextSpread);
      };

      drawEdges(root, 400, 50, 180);
      drawNodes(root, 400, 50, 180);

      svg.innerHTML = html;
    };

    const insert = (node, val) => {
      if (!node) return new BSTNode(val);
      if (val < node.val) node.left = insert(node.left, val);
      else if (val > node.val) node.right = insert(node.right, val);
      return node;
    };

    const findMin = (node) => {
      if (!node.left) return node.val;
      return findMin(node.left);
    };

    const findMinNode = (node) => {
      if (!node.left) return node;
      return findMinNode(node.left);
    };

    const deleteNode = (node, val) => {
      if (!node) return null;
      if (val < node.val) node.left = deleteNode(node.left, val);
      else if (val > node.val) node.right = deleteNode(node.right, val);
      else {
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        node.val = findMin(node.right);
        node.right = deleteNode(node.right, node.val);
      }
      return node;
    };

    const search = async (node, val, path = []) => {
      if (!node) {
        this.app.showNotification(`${val} not found!`, 'warning');
        return;
      }

      if (this.visitedNodes.includes(node.id)) {
        this.visitedNodes = [];
      }
      this.visitedNodes.push(node.id);
      renderBST();
      await this.delay(this.animationSpeed);

      if (val === node.val) {
        this.app.showNotification(`Found ${val}!`, 'success');
        addHistory('Search', `Found ${val}`);
        return;
      }

      if (val < node.val) await search(node.left, val, [...path, node.val]);
      else await search(node.right, val, [...path, node.val]);
    };

    const inorder = async (node, result = []) => {
      if (!node) return result;
      await inorder(node.left, result);
      this.visitedNodes.push(node.id);
      renderBST();
      await this.delay(this.animationSpeed);
      result.push(node.val);
      await inorder(node.right, result);
      return result;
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

    renderBST();
    renderHistory();

    document.getElementById('bstInsertBtn').addEventListener('click', () => {
      const val = parseInt(document.getElementById('bstValueInput').value);
      if (isNaN(val)) return;
      root = insert(root, val);
      addHistory('Insert', `Inserted ${val}`);
      document.getElementById('bstValueInput').value = Math.floor(Math.random() * 100);
      renderBST();
    });

    document.getElementById('bstDeleteBtn').addEventListener('click', () => {
      const val = parseInt(document.getElementById('bstValueInput').value);
      if (isNaN(val)) return;
      root = deleteNode(root, val);
      addHistory('Delete', `Deleted ${val}`);
      renderBST();
    });

    document.getElementById('bstSearchBtn').addEventListener('click', async () => {
      const val = parseInt(document.getElementById('bstValueInput').value);
      if (isNaN(val)) return;
      this.visitedNodes = [];
      await search(root, val);
    });

    document.getElementById('bstRandomBtn').addEventListener('click', () => {
      root = null;
      const values = Array.from({ length: 7 }, () => Math.floor(Math.random() * 100));
      values.forEach(v => root = insert(root, v));
      addHistory('Random', `Created tree with values: ${values.join(', ')}`);
      renderBST();
    });

    document.getElementById('bstInorderBtn').addEventListener('click', async () => {
      this.visitedNodes = [];
      const result = await inorder(root);
      document.getElementById('bstOutput').innerHTML = `<strong>Inorder (Sorted):</strong> ${result.join(' → ')}`;
      addHistory('Inorder', `Result: ${result.join(', ')}`);
    });

    document.getElementById('bstMinBtn').addEventListener('click', () => {
      if (!root) {
        this.app.showNotification('Tree is empty', 'warning');
        return;
      }
      const minVal = findMin(root);
      this.app.showNotification(`Minimum: ${minVal}`, 'info');
      addHistory('FindMin', `Minimum value: ${minVal}`);
    });

    document.getElementById('bstMaxBtn').addEventListener('click', () => {
      if (!root) {
        this.app.showNotification('Tree is empty', 'warning');
        return;
      }
      let node = root;
      while (node.right) node = node.right;
      this.app.showNotification(`Maximum: ${node.val}`, 'info');
      addHistory('FindMax', `Maximum value: ${node.val}`);
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('bst', {
      description: 'A Binary Search Tree (BST) maintains sorted order: left subtree values < node < right subtree values.',
      operations: ['Insert: O(log n) avg', 'Delete: O(log n) avg', 'Search: O(log n) avg', 'Min/Max: O(log n) avg'],
      timeComplexity: 'O(log n) average, O(n) worst (unbalanced)',
      spaceComplexity: 'O(n)',
      applications: ['Database indexing', 'Symbol tables', 'Dictionary', 'Priority queues', 'Sets'],
      advantages: ['Maintains sorted order', 'Efficient search O(log n)', 'Dynamic insertion/deletion', 'Inorder yields sorted sequence'],
      disadvantages: ['May become unbalanced', 'Worst case O(n) operations', 'No guarantee of balance', 'Complex deletion with two children']
    });
  }

  // ===== AVL TREE =====
  renderAVLTree() {
    const visCol = document.getElementById('visualizationColumn');

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">AVL Tree Visualization</h2>
          <span id="avlNodeCount" class="badge badge-primary">Self-Balancing BST</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="height: 400px;">
            <svg id="avlSvg" width="100%" height="100%" viewBox="0 0 800 400"></svg>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="number" class="input" id="avlValueInput" value="${Math.floor(Math.random() * 100)}">
            </div>
            <button class="btn btn-primary" id="avlInsertBtn">Insert</button>
            <button class="btn btn-danger" id="avlDeleteBtn">Delete</button>
            <button class="btn btn-secondary" id="avlRandomBtn">Random Tree</button>
          </div>

          <div id="avlRotationInfo" class="mt-3" style="padding: var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md);"></div>

          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    class AVLNode {
      constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
        this.height = 1;
        this.id = Date.now() + Math.random();
      }
    }

    let root = null;
    let rotationLog = '';

    const getHeight = (node) => node ? node.height : 0;
    const getBalance = (node) => node ? getHeight(node.left) - getHeight(node.right) : 0;
    const updateHeight = (node) => {
      if (node) node.height = 1 + Math.max(getHeight(node.left), getHeight(node.right));
    };

    const rotateRight = (y) => {
      rotationLog = `Right rotation on ${y.val}`;
      const x = y.left;
      const T2 = x.right;
      x.right = y;
      y.left = T2;
      updateHeight(y);
      updateHeight(x);
      return x;
    };

    const rotateLeft = (x) => {
      rotationLog = `Left rotation on ${x.val}`;
      const y = x.right;
      const T2 = y.left;
      y.left = x;
      x.right = T2;
      updateHeight(x);
      updateHeight(y);
      return y;
    };

    const insert = (node, val) => {
      if (!node) return new AVLNode(val);
      if (val < node.val) node.left = insert(node.left, val);
      else if (val > node.val) node.right = insert(node.right, val);
      else return node;

      updateHeight(node);
      const balance = getBalance(node);

      // Left Left
      if (balance > 1 && val < node.left.val) return rotateRight(node);
      // Right Right
      if (balance < -1 && val > node.right.val) return rotateLeft(node);
      // Left Right
      if (balance > 1 && val > node.left.val) {
        node.left = rotateLeft(node.left);
        return rotateRight(node);
      }
      // Right Left
      if (balance < -1 && val < node.right.val) {
        node.right = rotateRight(node.right);
        return rotateLeft(node);
      }

      return node;
    };

    const getMinNode = (node) => {
      while (node.left) node = node.left;
      return node;
    };

    const deleteNode = (node, val) => {
      if (!node) return null;
      if (val < node.val) node.left = deleteNode(node.left, val);
      else if (val > node.val) node.right = deleteNode(node.right, val);
      else {
        if (!node.left || !node.right) {
          const temp = node.left || node.right;
          if (!temp) return null;
          return temp;
        }
        const temp = getMinNode(node.right);
        node.val = temp.val;
        node.right = deleteNode(node.right, temp.val);
      }

      updateHeight(node);
      const balance = getBalance(node);

      if (balance > 1 && getBalance(node.left) >= 0) return rotateRight(node);
      if (balance > 1 && getBalance(node.left) < 0) {
        node.left = rotateLeft(node.left);
        return rotateRight(node);
      }
      if (balance < -1 && getBalance(node.right) <= 0) return rotateLeft(node);
      if (balance < -1 && getBalance(node.right) > 0) {
        node.right = rotateRight(node.right);
        return rotateLeft(node);
      }

      return node;
    };

    const renderAVL = () => {
      const svg = document.getElementById('avlSvg');
      if (!svg) return;
      const badge = document.getElementById('avlNodeCount');

      if (!root) {
        svg.innerHTML = '<text x="400" y="200" text-anchor="middle" fill="var(--text-tertiary)">AVL Tree is empty</text>';
        if (badge) badge.textContent = 'Self-Balancing BST';
        return;
      }

      if (badge) badge.textContent = `${countNodes(root)} nodes`;

      let html = '<defs><linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#8b5cf6"/><stop offset="100%" style="stop-color:#6366f1"/></linearGradient></defs>';

      const drawEdges = (node, x, y, spread) => {
        if (!node) return;
        const nextY = y + 70;
        const nextSpread = spread / 2;

        if (node.left) {
          html += `<line x1="${x}" y1="${y + 20}" x2="${x - nextSpread}" y2="${nextY - 20}" stroke="var(--border-default)" stroke-width="2"/>`;
          drawEdges(node.left, x - nextSpread, nextY, nextSpread);
        }
        if (node.right) {
          html += `<line x1="${x}" y1="${y + 20}" x2="${x + nextSpread}" y2="${nextY - 20}" stroke="var(--border-default)" stroke-width="2"/>`;
          drawEdges(node.right, x + nextSpread, nextY, nextSpread);
        }
      };

      const drawNodes = (node, x, y, spread) => {
        if (!node) return;

        const balance = getBalance(node);
        let balanceColor = balance > 1 || balance < -1 ? 'var(--warning-500)' : 'var(--success-500)';

        html += `<g>
          <circle cx="${x}" cy="${y}" r="22" fill="url(#nodeGradient)"/>
          <text x="${x}" y="${y + 5}" text-anchor="middle" fill="white" font-family="var(--font-mono)">${node.val}</text>
          <text x="${x}" y="${y - 30}" text-anchor="middle" fill="${balanceColor}" font-size="10">BF:${balance}</text>
        </g>`;

        const nextY = y + 70;
        const nextSpread = spread / 2;

        if (node.left) drawNodes(node.left, x - nextSpread, nextY, nextSpread);
        if (node.right) drawNodes(node.right, x + nextSpread, nextY, nextSpread);
      };

      drawEdges(root, 400, 50, 180);
      drawNodes(root, 400, 50, 180);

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

    renderAVL();
    renderHistory();

    document.getElementById('avlInsertBtn').addEventListener('click', () => {
      const val = parseInt(document.getElementById('avlValueInput').value);
      if (isNaN(val)) return;
      rotationLog = '';
      root = insert(root, val);
      addHistory('Insert', `Inserted ${val}${rotationLog ? `. ${rotationLog}` : ''}`);
      document.getElementById('avlRotationInfo').innerHTML = rotationLog ? `<strong>Last Rotation:</strong> ${rotationLog}` : '';
      document.getElementById('avlValueInput').value = Math.floor(Math.random() * 100);
      renderAVL();
    });

    document.getElementById('avlDeleteBtn').addEventListener('click', () => {
      const val = parseInt(document.getElementById('avlValueInput').value);
      if (isNaN(val)) return;
      rotationLog = '';
      root = deleteNode(root, val);
      addHistory('Delete', `Deleted ${val}${rotationLog ? `. ${rotationLog}` : ''}`);
      document.getElementById('avlRotationInfo').innerHTML = rotationLog ? `<strong>Last Rotation:</strong> ${rotationLog}` : '';
      renderAVL();
    });

    document.getElementById('avlRandomBtn').addEventListener('click', () => {
      root = null;
      const values = Array.from({ length: 7 }, () => Math.floor(Math.random() * 100));
      values.forEach(v => root = insert(root, v));
      addHistory('Random', `Created AVL tree with: ${values.join(', ')}`);
      renderAVL();
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('avl', {
      description: 'An AVL Tree is a self-balancing BST where heights of left and right subtrees differ by at most 1.',
      operations: ['Insert: O(log n)', 'Delete: O(log n)', 'Search: O(log n)', 'Rotations: O(1)'],
      timeComplexity: 'All operations O(log n) guaranteed',
      spaceComplexity: 'O(n)',
      applications: ['Database indexing', 'Memory management', 'File systems', 'Game leaderboards'],
      advantages: ['Guaranteed O(log n)', 'Auto-balancing', 'Efficient search always', 'Predictable performance'],
      disadvantages: ['Complex implementation', 'Rotation overhead on insert/delete', 'Extra height field storage', 'More rotations than Red-Black in some cases']
    });
  }

  // ===== HEAP =====
  renderHeap() {
    const visCol = document.getElementById('visualizationColumn');

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Heap Tree Visualization</h2>
          <span class="badge badge-primary">Min-Heap</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="height: 400px; flex-direction: row;">
            <div style="flex: 1; padding: var(--space-4);">
              <svg id="heapSvg" width="100%" height="350" viewBox="0 0 500 350"></svg>
            </div>
            <div style="flex: 0.5; padding: var(--space-4); background: var(--surface-glass); border-left: 1px solid var(--border-subtle);">
              <h4 style="font-size: 0.875rem; color: var(--text-tertiary); margin-bottom: var(--space-2);">Array Representation</h4>
              <div id="heapArray" style="display: flex; flex-direction: column; font-family: var(--font-mono); font-size: 0.8rem;"></div>
            </div>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Value</label>
              <input type="number" class="input" id="heapValueInput" value="${Math.floor(Math.random() * 100)}">
            </div>
            <button class="btn btn-primary" id="heapInsertBtn">Insert</button>
            <button class="btn btn-danger" id="heapExtractBtn" >Extract Min</button>
            <button class="btn btn-secondary" id="heapRandomBtn">Random Heap</button>
            <button class="btn btn-secondary" id="heapifyBtn">Heapify</button>
          </div>

          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    let heap = [];

    const parentIdx = (i) => Math.floor((i - 1) / 2);
    const leftChildIdx = (i) => 2 * i + 1;
    const rightChildIdx = (i) => 2 * i + 2;

    const swap = (i, j) => {
      [heap[i], heap[j]] = [heap[j], heap[i]];
    };

    const heapifyUp = (i) => {
      while (i > 0 && heap[parentIdx(i)] > heap[i]) {
        swap(i, parentIdx(i));
        i = parentIdx(i);
      }
    };

    const heapifyDown = (i, n = heap.length) => {
      let smallest = i;
      const left = leftChildIdx(i);
      const right = rightChildIdx(i);

      if (left < n && heap[left] < heap[smallest]) smallest = left;
      if (right < n && heap[right] < heap[smallest]) smallest = right;

      if (smallest !== i) {
        swap(i, smallest);
        heapifyDown(smallest, n);
      }
    };

    const insert = (val) => {
      heap.push(val);
      heapifyUp(heap.length - 1);
    };

    const extractMin = () => {
      if (heap.length === 0) return null;
      const min = heap[0];
      heap[0] = heap[heap.length - 1];
      heap.pop();
      heapifyDown(0);
      return min;
    };

    const buildHeap = (arr) => {
      heap = [...arr];
      for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
        heapifyDown(i);
      }
    };

    const renderHeap = () => {
      const svg = document.getElementById('heapSvg');
      if (!svg) return;

      if (heap.length === 0) {
        svg.innerHTML = '<text x="250" y="175" text-anchor="middle" fill="var(--text-tertiary)">Heap is empty</text>';
        const heapArr = document.getElementById('heapArray');
        if (heapArr) heapArr.innerHTML = '<div style="color: var(--text-tertiary);">[]</div>';
        return;
      }

      let html = '';
      const NODE_RADIUS = 22;
      const LEVEL_GAP = 70;

      const drawEdges = (i, x, y, spread) => {
        const left = leftChildIdx(i);
        const right = rightChildIdx(i);
        const nextY = y + LEVEL_GAP;

        if (left < heap.length) {
          const childX = x - spread;
          html += `<line x1="${x}" y1="${y + NODE_RADIUS}" x2="${childX}" y2="${nextY - NODE_RADIUS}" stroke="var(--border-default)" stroke-width="2"/>`;
          drawEdges(left, childX, nextY, spread / 2);
        }
        if (right < heap.length) {
          const childX = x + spread;
          html += `<line x1="${x}" y1="${y + NODE_RADIUS}" x2="${childX}" y2="${nextY - NODE_RADIUS}" stroke="var(--border-default)" stroke-width="2"/>`;
          drawEdges(right, childX, nextY, spread / 2);
        }
      };

      const drawNodes = (i, x, y, spread) => {
        if (i >= heap.length) return;

        const isMin = i === 0;
        let fill = isMin ? 'var(--accent-500)' : 'var(--secondary-500)';

        html += `<circle cx="${x}" cy="${y}" r="${NODE_RADIUS}" fill="${fill}"/>`;
        html += `<text x="${x}" y="${y + 5}" text-anchor="middle" fill="white" font-family="var(--font-mono)" font-weight="700" font-size="14">${heap[i]}</text>`;

        const left = leftChildIdx(i);
        const right = rightChildIdx(i);
        const nextY = y + LEVEL_GAP;

        if (left < heap.length) drawNodes(left, x - spread, nextY, spread / 2);
        if (right < heap.length) drawNodes(right, x + spread, nextY, spread / 2);
      };

      drawEdges(0, 250, 50, 120);
      drawNodes(0, 250, 50, 120);

      svg.innerHTML = html;

      // Array representation
      document.getElementById('heapArray').innerHTML = heap.map((val, i) => `
        <div style="display: flex; align-items: center; gap: var(--space-2); padding: var(--space-1);">
          <span style="color: var(--text-tertiary);">[${i}]</span>
          <span style="color: ${i === 0 ? 'var(--accent-500)' : 'var(--text-primary)'}; font-weight: ${i === 0 ? '600' : '400'};">${val}</span>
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

    renderHeap();
    renderHistory();

    document.getElementById('heapInsertBtn').addEventListener('click', () => {
      const val = parseInt(document.getElementById('heapValueInput').value);
      if (isNaN(val)) return;
      insert(val);
      addHistory('Insert', `Inserted ${val}`);
      document.getElementById('heapValueInput').value = Math.floor(Math.random() * 100);
      renderHeap();
    });

    document.getElementById('heapExtractBtn').addEventListener('click', () => {
      const min = extractMin();
      if (min === null) {
        this.app.showNotification('Heap is empty!', 'error');
        return;
      }
      addHistory('Extract', `Extracted min: ${min}`);
      renderHeap();
    });

    document.getElementById('heapRandomBtn').addEventListener('click', () => {
      const arr = Array.from({ length: 7 }, () => Math.floor(Math.random() * 100));
      buildHeap(arr);
      addHistory('Heapify', `Built heap from: ${arr.join(', ')}`);
      renderHeap();
    });

    document.getElementById('heapifyBtn').addEventListener('click', () => {
      if (heap.length === 0) return;
      buildHeap(heap);
      addHistory('Heapify', 'Re-heapified');
      renderHeap();
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('heap', {
      description: 'A Heap is a complete binary tree where parent nodes have special ordering relative to children. Min-heap: parent ≤ children.',
      operations: ['Insert: O(log n)', 'Extract Min/Max: O(log n)', 'Peek: O(1)', 'Build heap: O(n)'],
      timeComplexity: 'Insert/Extract O(log n), Peek O(1)',
      spaceComplexity: 'O(n)',
      applications: ['Priority queues', 'Heap sort', 'Graph algorithms (Dijkstra)', 'Median finding', 'Scheduling'],
      advantages: ['O(1) peek min/max', 'Efficient priority queue', 'Array implementation', 'O(n) heap construction'],
      disadvantages: ['O(log n) for other operations', 'No efficient search', 'Not cache-friendly as BST', 'No sorted traversal']
    });
  }

  // ===== DIRECTED GRAPH =====
  renderGraphDirected() {
    const visCol = document.getElementById('visualizationColumn');
    this.visitedNodes = [];

    // Simple graph with adjacency list
    const nodes = [
      { id: 0, label: 'A', x: 150, y: 80 },
      { id: 1, label: 'B', x: 350, y: 80 },
      { id: 2, label: 'C', x: 550, y: 80 },
      { id: 3, label: 'D', x: 150, y: 250 },
      { id: 4, label: 'E', x: 350, y: 250 },
      { id: 5, label: 'F', x: 550, y: 250 }
    ];

    const edges = [
      { from: 0, to: 1 }, { from: 0, to: 3 },
      { from: 1, to: 2 }, { from: 1, to: 4 },
      { from: 2, to: 5 },
      { from: 3, to: 4 }, { from: 4, to: 5 }
    ];

    const adjList = {};
    nodes.forEach(n => adjList[n.id] = []);
    edges.forEach(e => adjList[e.from].push(e.to));

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Directed Graph Visualization</h2>
          <span class="badge badge-primary">${nodes.length} vertices, ${edges.length} edges</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="height: 350px; flex-direction: row;">
            <div style="flex: 2;">
              <svg id="directedGraphSvg" width="100%" height="100%" viewBox="0 0 700 330"></svg>
            </div>
            <div style="flex: 1; padding: var(--space-4); background: var(--surface-glass); border-left: 1px solid var(--border-subtle); font-size: 0.8rem;">
              <h4 style="margin-bottom: var(--space-2); color: var(--text-tertiary);">Adjacency List</h4>
              <div id="adjListDisplay"></div>
            </div>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Start Node</label>
              <select class="input" id="graphStartInput">
                ${nodes.map(n => `<option value="${n.id}">${n.label}</option>`).join('')}
              </select>
            </div>
            <button class="btn btn-secondary" id="bfsBtn">BFS</button>
            <button class="btn btn-secondary" id="dfsBtn">DFS</button>
            <button class="btn btn-secondary" id="resetGraphBtn">Reset</button>
          </div>

          <div id="graphOutput" class="mt-3" style="padding: var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md);"></div>

          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    const renderAdjList = () => {
      const display = document.getElementById('adjListDisplay');
      display.innerHTML = nodes.map(n => {
        const neighbors = adjList[n.id].map(id => nodes.find(x => x.id === id).label).join(', ');
        return `<div style="margin-bottom: var(--space-2);"><strong>${n.label}:</strong> ${neighbors || '(empty)'}</div>`;
      }).join('');
    };

    const renderGraph = () => {
      const svg = document.getElementById('directedGraphSvg');
      let html = `
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="var(--border-default)"/>
          </marker>
          <marker id="arrowheadVisited" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="var(--success-500)"/>
          </marker>
          <marker id="arrowheadPath" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="var(--accent-500)"/>
          </marker>
        </defs>
      `;

      // Draw edges
      edges.forEach(edge => {
        const fromNode = nodes.find(n => n.id === edge.from);
        const toNode = nodes.find(n => n.id === edge.to);
        const isVisited = this.visitedNodes.includes(edge.from) && this.visitedNodes.includes(edge.to);
        const isPath = this.currentPath.includes(edge.from) && this.currentPath.includes(edge.to);

        const dx = toNode.x - fromNode.x;
        const dy = toNode.y - fromNode.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const startX = fromNode.x + (dx / dist) * 25;
        const startY = fromNode.y + (dy / dist) * 25;
        const endX = toNode.x - (dx / dist) * 30;
        const endY = toNode.y - (dy / dist) * 30;

        const strokeColor = isPath ? 'var(--accent-500)' : isVisited ? 'var(--success-500)' : 'var(--border-default)';
        const marker = isPath ? 'arrowheadPath' : isVisited ? 'arrowheadVisited' : 'arrowhead';

        html += `<line x1="${startX}" y1="${startY}" x2="${endX}" y2="${endY}" stroke="${strokeColor}" stroke-width="2" marker-end="url(#${marker})"/>`;
      });

      // Draw nodes
      nodes.forEach(node => {
        const isVisited = this.visitedNodes.includes(node.id);
        const isCurrent = this.currentPath.length > 0 && this.currentPath[this.currentPath.length - 1] === node.id;
        let fill = 'var(--primary-500)';
        if (isCurrent) fill = 'var(--accent-500)';
        else if (isVisited) fill = 'var(--success-500)';

        html += `<circle cx="${node.x}" cy="${node.y}" r="22" fill="${fill}" style="cursor:pointer"/>`;
        html += `<text x="${node.x}" y="${node.y + 5}" text-anchor="middle" fill="white" font-family="var(--font-mono)">${node.label}</text>`;
      });

      svg.innerHTML = html;
    };

    const bfs = async (startId) => {
      this.visitedNodes = [];
      this.currentPath = [];
      const visited = new Set();
      const queue = [startId];
      const result = [];

      while (queue.length > 0) {
        const nodeId = queue.shift();
        if (visited.has(nodeId)) continue;
        visited.add(nodeId);
        this.visitedNodes.push(nodeId);
        this.currentPath.push(nodeId);
        result.push(nodes.find(n => n.id === nodeId).label);
        renderGraph();
        await this.delay(this.animationSpeed);

        for (const neighbor of adjList[nodeId]) {
          if (!visited.has(neighbor)) {
            queue.push(neighbor);
          }
        }
      }

      this.currentPath = [];
      renderGraph();
      return result;
    };

    const dfs = async (startId) => {
      this.visitedNodes = [];
      this.currentPath = [];
      const visited = new Set();
      const result = [];

      const dfsHelper = async (nodeId) => {
        if (visited.has(nodeId)) return;
        visited.add(nodeId);
        this.visitedNodes.push(nodeId);
        this.currentPath.push(nodeId);
        result.push(nodes.find(n => n.id === nodeId).label);
        renderGraph();
        await this.delay(this.animationSpeed);

        for (const neighbor of adjList[nodeId]) {
          await dfsHelper(neighbor);
        }
      };

      await dfsHelper(startId);

      this.currentPath = [];
      renderGraph();
      return result;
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

    renderGraph();
    renderAdjList();
    renderHistory();

    document.getElementById('bfsBtn').addEventListener('click', async () => {
      const startId = parseInt(document.getElementById('graphStartInput').value);
      document.getElementById('graphOutput').innerHTML = 'Running BFS...';
      const result = await bfs(startId);
      document.getElementById('graphOutput').innerHTML = `<strong>BFS Traversal:</strong> ${result.join(' → ')}`;
      addHistory('BFS', `Starting from ${nodes.find(n => n.id === startId).label}: ${result.join(' → ')}`);
    });

    document.getElementById('dfsBtn').addEventListener('click', async () => {
      const startId = parseInt(document.getElementById('graphStartInput').value);
      document.getElementById('graphOutput').innerHTML = 'Running DFS...';
      const result = await dfs(startId);
      document.getElementById('graphOutput').innerHTML = `<strong>DFS Traversal:</strong> ${result.join(' → ')}`;
      addHistory('DFS', `Starting from ${nodes.find(n => n.id === startId).label}: ${result.join(' → ')}`);
    });

    document.getElementById('resetGraphBtn').addEventListener('click', () => {
      this.visitedNodes = [];
      this.currentPath = [];
      renderGraph();
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('graph-directed', {
      description: 'A Directed Graph (Digraph) has edges with direction - edges go from one vertex to another in one direction only.',
      operations: ['Add vertex/edge: O(1)', 'Remove: O(V+E)', 'BFS/DFS: O(V+E)', 'Detect cycle: O(V+E)'],
      timeComplexity: 'Traversal O(V+E), where V = vertices, E = edges',
      spaceComplexity: 'O(V+E)',
      applications: ['Social networks', 'Web crawling', 'Dependency resolution', 'GPS navigation', 'Course prerequisites'],
      advantages: ['Models directional relationships', 'Wide applicability', 'Flexible structure'],
      disadvantages: ['More complex than undirected', 'Edge direction can be confusing', 'Path not always symmetric']
    });
  }

  // ===== UNDIRECTED GRAPH =====
  renderGraphUndirected() {
    const visCol = document.getElementById('visualizationColumn');
    this.visitedNodes = [];

    const nodes = [
      { id: 0, label: 'A', x: 250, y: 60 },
      { id: 1, label: 'B', x: 450, y: 60 },
      { id: 2, label: 'C', x: 150, y: 180 },
      { id: 3, label: 'D', x: 350, y: 180 },
      { id: 4, label: 'E', x: 550, y: 180 },
      { id: 5, label: 'F', x: 250, y: 300 },
      { id: 6, label: 'G', x: 450, y: 300 }
    ];

    const edges = [
      { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 },
      { from: 1, to: 3 }, { from: 1, to: 4 },
      { from: 2, to: 5 },
      { from: 3, to: 5 }, { from: 3, to: 6 },
      { from: 4, to: 6 },
      { from: 5, to: 6 }
    ];

    const adjList = {};
    nodes.forEach(n => adjList[n.id] = []);
    edges.forEach(e => {
      adjList[e.from].push(e.to);
      adjList[e.to].push(e.from);
    });

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Undirected Graph Visualization</h2>
          <span class="badge badge-primary">${nodes.length} vertices, ${edges.length} edges</span>
        </div>
        <div class="card-content">
          <div style="display: flex; align-items: center; gap: var(--space-2); margin-bottom: var(--space-4); background: var(--surface-glass); padding: var(--space-2); border-radius: var(--radius-md);">
            <label style="font-size: 0.875rem; color: var(--text-tertiary);">Degree:</label>
            ${nodes.map(n => `<span style="font-size: 0.75rem; padding: var(--space-1) var(--space-2); background: var(--surface-card); border-radius: var(--radius-sm);">${n.label}(${adjList[n.id].length})</span>`).join('')}
          </div>

          <div class="visualization-container" style="height: 350px;">
            <svg id="undirectedGraphSvg" width="100%" height="100%" viewBox="0 0 700 350"></svg>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Start</label>
              <select class="input" id="undirStartInput">
                ${nodes.map(n => `<option value="${n.id}">${n.label}</option>`).join('')}
              </select>
            </div>
            <button class="btn btn-secondary" id="undirBfsBtn">BFS</button>
            <button class="btn btn-secondary" id="undirDfsBtn">DFS</button>
            <button class="btn btn-secondary" id="undirResetBtn">Reset</button>
          </div>

          <div id="undirOutput" class="mt-3" style="padding: var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md);"></div>

          <div id="historyPanel" class="history-panel mt-4" ></div>
        </div>
      </div>
    `;

    const renderGraph = () => {
      const svg = document.getElementById('undirectedGraphSvg');

      let html = '';

      // Draw edges
      const drawnEdges = new Set();
      edges.forEach(edge => {
        const edgeKey = `${Math.min(edge.from, edge.to)}-${Math.max(edge.from, edge.to)}`;
        if (drawnEdges.has(edgeKey)) return;
        drawnEdges.add(edgeKey);

        const fromNode = nodes.find(n => n.id === edge.from);
        const toNode = nodes.find(n => n.id === edge.to);
        const isVisited = this.visitedNodes.includes(edge.from) && this.visitedNodes.includes(edge.to);

        const strokeColor = isVisited ? 'var(--success-500)' : 'var(--border-default)';
        html += `<line x1="${fromNode.x}" y1="${fromNode.y}" x2="${toNode.x}" y2="${toNode.y}" stroke="${strokeColor}" stroke-width="2"/>`;
      });

      // Draw nodes
      nodes.forEach(node => {
        const isVisited = this.visitedNodes.includes(node.id);
        const isCurrent = this.currentPath.length > 0 && this.currentPath[this.currentPath.length - 1] === node.id;
        let fill = 'var(--primary-500)';
        if (isCurrent) fill = 'var(--accent-500)';
        else if (isVisited) fill = 'var(--success-500)';

        html += `<circle cx="${node.x}" cy="${node.y}" r="22" fill="${fill}"/>`;
        html += `<text x="${node.x}" y="${node.y + 5}" text-anchor="middle" fill="white" font-family="var(--font-mono)">${node.label}</text>`;
      });

      svg.innerHTML = html;
    };

    const bfs = async (startId) => {
      this.visitedNodes = [];
      this.currentPath = [];
      const visited = new Set();
      const queue = [startId];
      const result = [];

      while (queue.length > 0) {
        const nodeId = queue.shift();
        if (visited.has(nodeId)) continue;
        visited.add(nodeId);
        this.visitedNodes.push(nodeId);
        this.currentPath.push(nodeId);
        result.push(nodes.find(n => n.id === nodeId).label);
        renderGraph();
        await this.delay(this.animationSpeed);

        for (const neighbor of adjList[nodeId]) {
          if (!visited.has(neighbor)) queue.push(neighbor);
        }
      }

      this.currentPath = [];
      renderGraph();
      return result;
    };

    const dfs = async (startId) => {
      this.visitedNodes = [];
      this.currentPath = [];
      const visited = new Set();
      const result = [];

      const dfsHelper = async (nodeId) => {
        if (visited.has(nodeId)) return;
        visited.add(nodeId);
        this.visitedNodes.push(nodeId);
        this.currentPath.push(nodeId);
        result.push(nodes.find(n => n.id === nodeId).label);
        renderGraph();
        await this.delay(this.animationSpeed);

        for (const neighbor of adjList[nodeId]) {
          await dfsHelper(neighbor);
        }
      };

      await dfsHelper(startId);

      this.currentPath = [];
      renderGraph();
      return result;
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

    const renderGraphSection = () => {
      renderGraph();
      renderHistory();
    };

    renderGraphSection();

    document.getElementById('undirBfsBtn').addEventListener('click', async () => {
      const startId = parseInt(document.getElementById('undirStartInput').value);
      document.getElementById('undirOutput').innerHTML = 'Running BFS...';
      const result = await bfs(startId);
      document.getElementById('undirOutput').innerHTML = `<strong>BFS:</strong> ${result.join(' → ')}`;
      addHistory('BFS', `Result: ${result.join(' → ')}`);
    });

    document.getElementById('undirDfsBtn').addEventListener('click', async () => {
      const startId = parseInt(document.getElementById('undirStartInput').value);
      document.getElementById('undirOutput').innerHTML = 'Running DFS...';
      const result = await dfs(startId);
      document.getElementById('undirOutput').innerHTML = `<strong>DFS:</strong> ${result.join(' → ')}`;
      addHistory('DFS', `Result: ${result.join(' → ')}`);
    });

    document.getElementById('undirResetBtn').addEventListener('click', () => {
      this.visitedNodes = [];
      this.currentPath = [];
      renderGraph();
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('graph-undirected', {
      description: 'An Undirected Graph has edges without direction - edges represent bidirectional connections between vertices.',
      operations: ['Add vertex/edge: O(1)', 'Remove: O(V+E)', 'BFS/DFS: O(V+E)', 'Connected components: O(V+E)'],
      timeComplexity: 'Traversal O(V+E)',
      spaceComplexity: 'O(V+E)',
      applications: ['Social networks (friendships)', 'Network routing', 'Mapping', 'Circuit design', 'Chemical formulas'],
      advantages: ['Simpler than directed', 'Natural for symmetric relations', 'Efficient for undirected problems'],
      disadvantages: ['Cannot model directional flow', 'Edge count doubled in adjacency matrix', 'Less precise relationship modeling']
    });
  }

  // ===== WEIGHTED GRAPH =====
  renderGraphWeighted() {
    const visCol = document.getElementById('visualizationColumn');
    this.visitedNodes = [];

    const nodes = [
      { id: 0, label: 'S', x: 100, y: 150 },
      { id: 1, label: 'A', x: 250, y: 80 },
      { id: 2, label: 'B', x: 250, y: 220 },
      { id: 3, label: 'C', x: 450, y: 80 },
      { id: 4, label: 'D', x: 450, y: 220 },
      { id: 5, label: 'E', x: 600, y: 150 }
    ];

    const edges = [
      { from: 0, to: 1, weight: 7 },
      { from: 0, to: 2, weight: 8 },
      { from: 1, to: 2, weight: 3 },
      { from: 1, to: 3, weight: 6 },
      { from: 2, to: 3, weight: 4 },
      { from: 2, to: 4, weight: 3 },
      { from: 3, to: 4, weight: 2 },
      { from: 3, to: 5, weight: 5 },
      { from: 4, to: 5, weight: 2 }
    ];

    const adjList = {};
    nodes.forEach(n => adjList[n.id] = []);
    edges.forEach(e => {
      adjList[e.from].push({ node: e.to, weight: e.weight });
      adjList[e.to].push({ node: e.from, weight: e.weight });
    });

    visCol.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Weighted Graph Visualization</h2>
          <span class="badge badge-primary">Dijkstra Shortest Path</span>
        </div>
        <div class="card-content">
          <div class="visualization-container" style="height: 350px;">
            <svg id="weightedGraphSvg" width="100%" height="100%" viewBox="0 0 700 300"></svg>
          </div>

          <div class="controls-panel mt-4">
            <div class="control-group">
              <label class="control-label">Start</label>
              <select class="input" id="dijkstraStart">
                ${nodes.map(n => `<option value="${n.id}">${n.label}</option>`).join('')}
              </select>
            </div>
            <div class="control-group">
              <label class="control-label">End</label>
              <select class="input" id="dijkstraEnd">
                ${nodes.map(n => `<option value="${n.id}" ${n.id === 5 ? 'selected' : ''}>${n.label}</option>`).join('')}
              </select>
            </div>
            <button class="btn btn-primary" id="dijkstraBtn">Run Dijkstra</button>
            <button class="btn btn-secondary" id="weightedResetBtn">Reset</button>
          </div>

          <div id="dijkstraOutput" class="mt-3" style="padding: var(--space-3); background: var(--surface-glass); border-radius: var(--radius-md);"></div>

          <div id="historyPanel" class="history-panel mt-4"></div>
        </div>
      </div>
    `;

    const renderGraph = () => {
      const svg = document.getElementById('weightedGraphSvg');

      let html = '';

      // Draw edges with weights
      const drawnEdges = new Set();
      edges.forEach(edge => {
        const edgeKey = `${Math.min(edge.from, edge.to)}-${Math.max(edge.from, edge.to)}`;
        if (drawnEdges.has(edgeKey)) return;
        drawnEdges.add(edgeKey);

        const fromNode = nodes.find(n => n.id === edge.from);
        const toNode = nodes.find(n => n.id === edge.to);
        const isVisited = this.visitedNodes.includes(edge.from) && this.visitedNodes.includes(edge.to);
        const isPath = this.currentPath.includes(edge.from) && this.currentPath.includes(edge.to);

        const midX = (fromNode.x + toNode.x) / 2;
        const midY = (fromNode.y + toNode.y) / 2;

        const strokeColor = isPath ? 'var(--accent-500)' : isVisited ? 'var(--success-500)' : 'var(--border-default)';

        html += `<line x1="${fromNode.x}" y1="${fromNode.y}" x2="${toNode.x}" y2="${toNode.y}" stroke="${strokeColor}" stroke-width="${isPath ? 4 : 2}"/>`;
        html += `<rect x="${midX - 12}" y="${midY - 10}" width="24" height="20" fill="var(--surface-card)" stroke="${strokeColor}" stroke-width="1" rx="4"/>`;
        html += `<text x="${midX}" y="${midY + 4}" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="12">${edge.weight}</text>`;
      });

      // Draw nodes
      nodes.forEach(node => {
        const isVisited = this.visitedNodes.includes(node.id);
        const isCurrent = this.currentPath.length > 0 && this.currentPath[this.currentPath.length - 1] === node.id;
        let fill = 'var(--primary-500)';
        if (isCurrent) fill = 'var(--accent-500)';
        else if (isVisited) fill = 'var(--success-500)';

        html += `<circle cx="${node.x}" cy="${node.y}" r="24" fill="${fill}"/>`;
        html += `<text x="${node.x}" y="${node.y + 5}" text-anchor="middle" fill="white" font-family="var(--font-mono)" font-weight="600">${node.label}</text>`;
      });

      svg.innerHTML = html;
    };

    const dijkstra = async (startId, endId) => {
      this.visitedNodes = [];
      this.currentPath = [];

      const distances = {};
      const previous = {};
      const visited = new Set();

      nodes.forEach(n => {
        distances[n.id] = Infinity;
        previous[n.id] = null;
      });
      distances[startId] = 0;

      const pq = [{ node: startId, dist: 0 }];

      while (pq.length > 0) {
        pq.sort((a, b) => a.dist - b.dist);
        const { node: current } = pq.shift();

        if (visited.has(current)) continue;
        visited.add(current);
        this.visitedNodes.push(current);
        renderGraph();
        await this.delay(this.animationSpeed);

        if (current === endId) break;

        for (const { node: neighbor, weight } of adjList[current]) {
          if (visited.has(neighbor)) continue;
          const newDist = distances[current] + weight;
          if (newDist < distances[neighbor]) {
            distances[neighbor] = newDist;
            previous[neighbor] = current;
            pq.push({ node: neighbor, dist: newDist });
          }
        }
      }

      // Reconstruct path
      const path = [];
      let current = endId;
      while (current !== null) {
        path.unshift(current);
        current = previous[current];
      }

      if (path[0] === startId) {
        this.currentPath = path;
        renderGraph();
        return { path, distance: distances[endId] };
      }

      return { path: null, distance: Infinity };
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

    const renderGraphSection = () => {
      renderGraph();
      renderHistory();
    };

    renderGraphSection();

    document.getElementById('dijkstraBtn').addEventListener('click', async () => {
      const startId = parseInt(document.getElementById('dijkstraStart').value);
      const endId = parseInt(document.getElementById('dijkstraEnd').value);

      document.getElementById('dijkstraOutput').innerHTML = 'Running Dijkstra\'s algorithm...';

      const result = await dijkstra(startId, endId);

      const startLabel = nodes.find(n => n.id === startId).label;
      const endLabel = nodes.find(n => n.id === endId).label;

      if (result.path && result.distance !== Infinity) {
        const pathLabels = result.path.map(id => nodes.find(n => n.id === id).label);
        document.getElementById('dijkstraOutput').innerHTML = `
          <strong>Shortest Path (${startLabel} → ${endLabel}):</strong> ${pathLabels.join(' → ')}<br>
          <strong>Total Distance:</strong> ${result.distance}
        `;
        addHistory('Dijkstra', `Path: ${pathLabels.join(' → ')}, Distance: ${result.distance}`);
      } else {
        document.getElementById('dijkstraOutput').innerHTML = `No path found from ${startLabel} to ${endLabel}`;
        this.currentPath = [];
        renderGraph();
      }
    });

    document.getElementById('weightedResetBtn').addEventListener('click', () => {
      this.visitedNodes = [];
      this.currentPath = [];
      document.getElementById('dijkstraOutput').innerHTML = '';
      renderGraph();
    });

    document.getElementById('infoColumn').innerHTML = this.getInfoPanel('graph-weighted', {
      description: 'A Weighted Graph has edges with weights (cost/distance). Used for optimization problems like shortest path.',
      operations: ['Dijkstra: O((V+E) log V)', 'Bellman-Ford: O(V·E)', 'Prim MST: O(E log V)', 'Kruskal: O(E log E)'],
      timeComplexity: 'Dijkstra O((V+E) log V) with min-heap',
      spaceComplexity: 'O(V+E)',
      applications: ['GPS navigation', 'Network routing', 'Flight scheduling', 'Resource allocation', 'MST construction'],
      advantages: ['Models real-world costs', 'Optimal path finding', 'Flexible weight assignment'],
      disadvantages: ['Complex algorithms needed', 'Negative weights need special handling', 'More memory than unweighted']
    });
  }

  // Helper methods
  renderSection(section) {
    switch (section) {
      case 'binary-tree': this.renderBinaryTree(); break;
      case 'bst': this.renderBST(); break;
      case 'avl': this.renderAVLTree(); break;
      case 'heap': this.renderHeap(); break;
      case 'graph-directed': this.renderGraphDirected(); break;
      case 'graph-undirected': this.renderGraphUndirected(); break;
      case 'graph-weighted': this.renderGraphWeighted(); break;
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
