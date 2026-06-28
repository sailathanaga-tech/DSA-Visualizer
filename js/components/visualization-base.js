// Base visualization component
export class VisualizationBase {
  constructor(container) {
    this.container = container;
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  clear() {
    if (this.container) {
      this.container.innerHTML = '';
    }
  }

  show(message) {
    const msg = document.createElement('div');
    msg.className = 'alert alert-info';
    msg.textContent = message;
    this.container.insertBefore(msg, this.container.firstChild);
    setTimeout(() => msg.remove(), 3000);
  }
}
