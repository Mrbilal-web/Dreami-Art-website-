// The site scripts register listeners on `document` and `window` at load time.
// Tests load them repeatedly, so track those listeners and allow removing them
// between loads to avoid stale handlers from a previous document.
const trackedListeners = [];

for (const target of [window, window.document]) {
  const originalAddEventListener = target.addEventListener.bind(target);
  target.addEventListener = (type, listener, options) => {
    trackedListeners.push({ target, type, listener, options });
    originalAddEventListener(type, listener, options);
  };
}

global.removeGlobalListeners = () => {
  while (trackedListeners.length > 0) {
    const { target, type, listener, options } = trackedListeners.pop();
    target.removeEventListener(type, listener, options);
  }
};

// jsdom does not implement innerText, which the site scripts use for the counter
// animation and chat messages. Map it onto textContent for the tests.
if (!("innerText" in window.HTMLElement.prototype)) {
  Object.defineProperty(window.HTMLElement.prototype, "innerText", {
    configurable: true,
    get() {
      return this.textContent;
    },
    set(value) {
      this.textContent = value;
    }
  });
}
