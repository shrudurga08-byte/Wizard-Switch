/**
 * InputHandler.js
 * Tracks keyboard state (continuous & single-frame triggers) and scaled canvas mouse coordinates.
 */
export class InputHandler {
  /**
   * @param {HTMLCanvasElement} canvas - Target game canvas for mouse coordinate scaling
   * @param {number} [tileSize=32] - Grid tile size in pixels for terrain snapping
   */
  constructor(canvas, tileSize = 32) {
    this.canvas = canvas;
    this.tileSize = tileSize;

    // Keyboard state sets
    this.keysDown = new Set();
    this.keysJustPressed = new Set();

    // Mouse state (in internal 960x540 canvas space)
    this.mouse = {
      x: canvas.width / 2,
      y: canvas.height / 2,
      gridX: Math.floor(canvas.width / 2 / tileSize),
      gridY: Math.floor(canvas.height / 2 / tileSize),
      isDown: false,
      justClicked: false,
      isInside: false,
    };

    // Action callback hooks (optional event-driven subscriptions)
    this.callbacks = {
      onJump: null,
      onSelectSpell: null, // (index: 0 | 1 | 2) => void
      onCycleSpell: null,  // (direction: -1 | 1) => void
      onCastSpell: null,   // (mouseState) => void
    };

    // Store bound listeners for clean disposal if needed
    this._onKeyDown = this.handleKeyDown.bind(this);
    this._onKeyUp = this.handleKeyUp.bind(this);
    this._onMouseMove = this.handleMouseMove.bind(this);
    this._onMouseDown = this.handleMouseDown.bind(this);
    this._onMouseUp = this.handleMouseUp.bind(this);
    this._onMouseEnter = () => { this.mouse.isInside = true; };
    this._onMouseLeave = () => {
      this.mouse.isInside = false;
      this.mouse.isDown = false;
    };
    this._onBlur = () => {
      this.keysDown.clear();
      this.keysJustPressed.clear();
      this.mouse.isDown = false;
    };

    this.attach();
  }

  attach() {
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);

    this.canvas.addEventListener('mousemove', this._onMouseMove);
    this.canvas.addEventListener('mousedown', this._onMouseDown);
    window.addEventListener('mouseup', this._onMouseUp);
    this.canvas.addEventListener('mouseenter', this._onMouseEnter);
    this.canvas.addEventListener('mouseleave', this._onMouseLeave);
  }

  destroy() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);

    this.canvas.removeEventListener('mousemove', this._onMouseMove);
    this.canvas.removeEventListener('mousedown', this._onMouseDown);
    window.removeEventListener('mouseup', this._onMouseUp);
    this.canvas.removeEventListener('mouseenter', this._onMouseEnter);
    this.canvas.removeEventListener('mouseleave', this._onMouseLeave);
  }

  /* ========================================================================
     Keyboard Handlers
     ======================================================================== */

  handleKeyDown(e) {
    // Prevent browser scrolling on Space and Arrow keys
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }

    // Ignore OS key-repeat events for single-press triggers
    if (e.repeat) return;

    const isNewPress = !this.keysDown.has(e.code);
    this.keysDown.add(e.code);

    if (isNewPress) {
      this.keysJustPressed.add(e.code);
      this.dispatchActionCallbacks(e.code);
    }
  }

  handleKeyUp(e) {
    this.keysDown.delete(e.code);
  }

  dispatchActionCallbacks(code) {
    // Jump (Space or W or Up Arrow)
    if (code === 'Space' || code === 'KeyW' || code === 'ArrowUp') {
      if (this.callbacks.onJump) this.callbacks.onJump();
    }

    // Direct Spell Selection (1, 2, 3)
    if (code === 'Digit1' && this.callbacks.onSelectSpell) this.callbacks.onSelectSpell(0);
    if (code === 'Digit2' && this.callbacks.onSelectSpell) this.callbacks.onSelectSpell(1);
    if (code === 'Digit3' && this.callbacks.onSelectSpell) this.callbacks.onSelectSpell(2);

    // Cycle Spells (Q = previous, E = next)
    if (code === 'KeyQ' && this.callbacks.onCycleSpell) this.callbacks.onCycleSpell(-1);
    if (code === 'KeyE' && this.callbacks.onCycleSpell) this.callbacks.onCycleSpell(1);
  }

  /* ========================================================================
     Mouse Handlers & Responsive Canvas Coordinate Mapping
     ======================================================================== */

  updateMousePosition(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    // Map screen CSS pixels to internal canvas resolution (960x540)
    const scaleX = this.canvas.width / rect.width;
    const scaleY = this.canvas.height / rect.height;

    const rawX = (clientX - rect.left) * scaleX;
    const rawY = (clientY - rect.top) * scaleY;

    // Clamp inside canvas bounds
    this.mouse.x = Math.max(0, Math.min(this.canvas.width - 1, rawX));
    this.mouse.y = Math.max(0, Math.min(this.canvas.height - 1, rawY));

    // Calculate snapped grid coordinates
    this.mouse.gridX = Math.floor(this.mouse.x / this.tileSize);
    this.mouse.gridY = Math.floor(this.mouse.y / this.tileSize);
  }

  handleMouseMove(e) {
    this.mouse.isInside = true;
    this.updateMousePosition(e.clientX, e.clientY);
  }

  handleMouseDown(e) {
    if (e.button !== 0) return; // Left-click only
    this.updateMousePosition(e.clientX, e.clientY);
    this.mouse.isDown = true;
    this.mouse.justClicked = true;

    if (this.callbacks.onCastSpell) {
      this.callbacks.onCastSpell({ ...this.mouse });
    }
  }

  handleMouseUp(e) {
    if (e.button === 0) {
      this.mouse.isDown = false;
    }
  }

  /* ========================================================================
     Polling API (For Physics & Update Loops)
     ======================================================================== */

  /**
   * Returns horizontal movement axis: -1 (Left), 0 (Neutral), or 1 (Right)
   */
  getHorizontalAxis() {
    const left = this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft') ? 1 : 0;
    const right = this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight') ? 1 : 0;
    return right - left;
  }

  /**
   * Returns vertical movement axis: -1 (Up), 0 (Neutral), or 1 (Down)
   */
  getVerticalAxis() {
    const up = this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp') ? 1 : 0;
    const down = this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown') ? 1 : 0;
    return down - up;
  }

  /**
   * Checks if Jump (Space, W, or ArrowUp) was triggered on this exact frame
   */
  isJumpPressed() {
    return (
      this.keysJustPressed.has('Space') ||
      this.keysJustPressed.has('KeyW') ||
      this.keysJustPressed.has('ArrowUp')
    );
  }

  /**
   * Checks if a key is currently held down
   * @param {string} code - KeyboardEvent.code (e.g., 'KeyA', 'ShiftLeft')
   */
  isKeyDown(code) {
    return this.keysDown.has(code);
  }

  /**
   * Checks if a key was pressed on this exact frame
   * @param {string} code - KeyboardEvent.code
   */
  wasKeyPressed(code) {
    return this.keysJustPressed.has(code);
  }

  /**
   * Must be called at the very end of every game update() tick
   * to clear single-frame input flags.
   */
  endFrame() {
    this.keysJustPressed.clear();
    this.mouse.justClicked = false;
  }
}