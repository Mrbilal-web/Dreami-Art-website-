const path = require("path");

const REPO_ROOT = path.join(__dirname, "..", "..");

/**
 * Records every IntersectionObserver created by the script under test so tests
 * can drive intersection callbacks manually.
 */
function installIntersectionObserver() {
  const observers = [];

  class FakeIntersectionObserver {
    constructor(callback, options) {
      this.callback = callback;
      this.options = options;
      this.observed = [];
      this.unobserved = [];
      observers.push(this);
    }

    observe(element) {
      this.observed.push(element);
    }

    unobserve(element) {
      this.unobserved.push(element);
    }

    disconnect() {}

    /** Fires the callback as if every given element scrolled into view. */
    trigger(elements, isIntersecting = true) {
      this.callback(
        elements.map(target => ({ target, isIntersecting })),
        this
      );
    }
  }

  global.IntersectionObserver = FakeIntersectionObserver;
  window.IntersectionObserver = FakeIntersectionObserver;

  return observers;
}

/** Minimal gsap/ScrollTrigger stand-ins that just record the animations set up. */
function installGsap() {
  const gsap = {
    registerPlugin: jest.fn(),
    from: jest.fn()
  };
  const ScrollTrigger = { name: "ScrollTrigger" };

  global.gsap = gsap;
  window.gsap = gsap;
  global.ScrollTrigger = ScrollTrigger;
  window.ScrollTrigger = ScrollTrigger;

  return { gsap, ScrollTrigger };
}

/**
 * jsdom has no 2d canvas implementation, so expose a recording context and stop
 * requestAnimationFrame from looping forever.
 */
function installCanvas() {
  const context = {
    clearRect: jest.fn(),
    beginPath: jest.fn(),
    arc: jest.fn(),
    fill: jest.fn(),
    fillStyle: null
  };

  window.HTMLCanvasElement.prototype.getContext = jest.fn(() => context);
  const requestAnimationFrame = jest.fn();
  global.requestAnimationFrame = requestAnimationFrame;
  window.requestAnimationFrame = requestAnimationFrame;

  return { context, requestAnimationFrame };
}

/**
 * Deterministic FileReader replacement: reads never resolve on their own, tests
 * flush them so the preview assertions do not depend on real async timing.
 */
function installFileReader() {
  const readers = [];

  class FakeFileReader {
    constructor() {
      this.onload = null;
      this.result = null;
      readers.push(this);
    }

    readAsDataURL(file) {
      this.file = file;
      this.result = `data:${file.type};base64,${file.name}`;
    }

    /** Fires the onload handler with the fake data URL. */
    flush() {
      this.onload({ target: { result: this.result } });
    }
  }

  global.FileReader = FakeFileReader;
  window.FileReader = FakeFileReader;

  return readers;
}

/** Attaches a fake file selection to a file input, which jsdom cannot do. */
function selectFile(input, file) {
  Object.defineProperty(input, "files", {
    configurable: true,
    writable: true,
    value: [file]
  });
  input.dispatchEvent(new window.Event("change"));
}

/** Replaces the document markup and drops listeners left by a previous load. */
function renderMarkup(markup) {
  global.removeGlobalListeners();
  document.body.innerHTML = markup;
  document.head.innerHTML = "";
  document.body.className = "";
}

/**
 * Loads one of the site's plain <script> files against the current document.
 * The files are side-effect only, so they are re-required with a fresh module
 * registry for every test.
 */
function loadScript(relativePath) {
  jest.isolateModules(() => {
    require(path.join(REPO_ROOT, relativePath));
  });
}

/** Runs the DOMContentLoaded handlers the scripts register at load time. */
function fireDomContentLoaded() {
  document.dispatchEvent(new window.Event("DOMContentLoaded"));
}

function click(element) {
  element.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
}

module.exports = {
  click,
  fireDomContentLoaded,
  installCanvas,
  installFileReader,
  installGsap,
  installIntersectionObserver,
  loadScript,
  renderMarkup,
  selectFile
};
