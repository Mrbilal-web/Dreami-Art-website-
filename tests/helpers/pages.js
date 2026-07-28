const fixtures = require("./fixtures");
const {
  fireDomContentLoaded,
  installCanvas,
  installFileReader,
  installGsap,
  installIntersectionObserver,
  loadScript,
  renderMarkup
} = require("./setup-page");

/**
 * Renders the home page markup, stubs the third party globals it depends on and
 * loads script.js. Timers stay under the caller's control because the typing and
 * counter animations schedule themselves recursively.
 */
function setupHomePage({ domContentLoaded = true } = {}) {
  renderMarkup(fixtures.homeMarkup);
  const observers = installIntersectionObserver();
  const gsapStubs = installGsap();
  const readers = installFileReader();

  loadScript("script.js");
  if (domContentLoaded) {
    fireDomContentLoaded();
  }

  return { observers, readers, ...gsapStubs };
}

function setupAboutPage({ domContentLoaded = true } = {}) {
  renderMarkup(fixtures.aboutMarkup);
  const canvasStubs = installCanvas();

  loadScript("about/script.js");
  if (domContentLoaded) {
    fireDomContentLoaded();
  }

  return canvasStubs;
}

function setupServicePage({ domContentLoaded = true } = {}) {
  renderMarkup(fixtures.serviceMarkup);

  loadScript("service/script.js");
  if (domContentLoaded) {
    fireDomContentLoaded();
  }
}

function setupPreloaderPage({ domContentLoaded = true } = {}) {
  renderMarkup(fixtures.preloaderMarkup);
  document.body.classList.add("loading");

  loadScript("Perloder/script.js");
  if (domContentLoaded) {
    fireDomContentLoaded();
  }
}

module.exports = {
  setupAboutPage,
  setupHomePage,
  setupPreloaderPage,
  setupServicePage
};
