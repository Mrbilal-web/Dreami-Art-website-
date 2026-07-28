const navbarMarkup = `
  <nav>
    <div class="dropdown"><a href="#">Collections</a></div>
    <button class="hamburger">menu</button>
    <div class="mobile-panel">
      <button class="mobile-close">close</button>
      <button class="mobile-coll-toggle">Collections</button>
      <ul class="mobile-coll-menu"></ul>
    </div>
  </nav>
`;

const chatMarkup = `
  <button id="chatToggle">chat</button>
  <div id="chatBox" style="display: none">
    <button id="chatClose">x</button>
    <div id="chatMessages"></div>
    <input id="chatInput" />
    <button id="sendMessage">send</button>
  </div>
`;

const footerMarkup = `
  <form id="newsletterForm"><input name="email" /><button type="submit">Go</button></form>
  <p id="subscribeMsg" style="display: none"></p>
`;

const homeMarkup = `
  ${navbarMarkup}
  ${chatMarkup}
  <h1 id="animatedText"></h1>

  <span class="counter-number" data-target="120">0</span>
  <span class="counter-number" data-target="4">0</span>

  <section>
    <div class="service-card">one</div>
    <div class="service-card">two</div>
    <div class="service-card">three</div>
    <div class="service-card">four</div>
  </section>

  <section id="blog-section">
    <button class="tab active" data-tab="1">Tab 1</button>
    <button class="tab" data-tab="2">Tab 2</button>
    <div class="blog-content active" id="tab-1">
      <article class="blog-card">a1</article>
      <article class="blog-card">a2</article>
    </div>
    <div class="blog-content" id="tab-2">
      <article class="blog-card">b1</article>
    </div>
  </section>

  <section>
    <button class="view-btn" data-img="img/por 1.webp">View</button>
    <button class="view-btn" data-img="img/por 2.jpg">View</button>
    <div id="portfolio-modal">
      <img class="modal-image" />
      <button class="modal-close">x</button>
    </div>
  </section>

  <div class="collection-item">c1</div>
  <div class="collection-item">c2</div>

  <form id="enrollForm">
    <input type="file" id="imageUpload" />
    <div id="previewContainer"></div>
    <p id="errorMsg"></p>
    <p id="successMessage" style="display: none"></p>
    <button type="submit">Submit</button>
  </form>

  ${footerMarkup}
`;

const aboutMarkup = `
  ${navbarMarkup}
  ${chatMarkup}
  <canvas id="bg-animation"></canvas>
  ${footerMarkup}
`;

const serviceMarkup = `
  ${navbarMarkup}
  ${chatMarkup}
  <div class="service-card">card</div>
  <div class="step">step</div>
  <div class="price-card">price</div>
  <button class="btn">Buy</button>
  ${footerMarkup}
`;

const preloaderMarkup = `
  <div id="preloader">loading…</div>
  <main id="main-content" style="display: none">content</main>
`;

module.exports = {
  navbarMarkup,
  chatMarkup,
  footerMarkup,
  homeMarkup,
  aboutMarkup,
  serviceMarkup,
  preloaderMarkup
};
