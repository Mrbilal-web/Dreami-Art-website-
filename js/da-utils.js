// ============================
// Shared error-handling helpers
// ============================
// Page features are initialised through these helpers so that a missing element
// or a failing third-party library reports itself in the console and never
// aborts the features that follow it.
const DA_LOG_PREFIX = "[DreamiArt]";

function daWarn(message, error) {
  if (error) {
    console.error(`${DA_LOG_PREFIX} ${message}`, error);
  } else {
    console.warn(`${DA_LOG_PREFIX} ${message}`);
  }
}

// Returns false (and logs which keys are missing) when any required element is absent.
function daRequire(elements, featureName) {
  const missing = Object.keys(elements).filter(key => !elements[key]);
  if (missing.length) {
    daWarn(`${featureName} disabled, missing element(s): ${missing.join(", ")}.`);
    return false;
  }
  return true;
}

function daInit(featureName, initFn) {
  try {
    initFn();
  } catch (error) {
    daWarn(`${featureName} failed to initialise.`, error);
  }
}

function daOnReady(featureName, initFn) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => daInit(featureName, initFn));
  } else {
    daInit(featureName, initFn);
  }
}

// Surface anything that still escapes instead of losing it.
window.addEventListener("error", e => daWarn("Uncaught error.", e.error || e.message));
window.addEventListener("unhandledrejection", e => daWarn("Unhandled promise rejection.", e.reason));
