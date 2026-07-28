const fixtures = require("./helpers/fixtures");
const { setupHomePage } = require("./helpers/pages");
const {
  click,
  fireDomContentLoaded,
  installFileReader,
  installGsap,
  installIntersectionObserver,
  loadScript,
  renderMarkup
} = require("./helpers/setup-page");

describe("home page navbar", () => {
  let dropdown;
  let hamburger;
  let mobilePanel;

  beforeEach(() => {
    jest.useFakeTimers();
    setupHomePage();
    dropdown = document.querySelector(".dropdown");
    hamburger = document.querySelector(".hamburger");
    mobilePanel = document.querySelector(".mobile-panel");
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("opens the desktop dropdown on hover and closes it when the pointer leaves", () => {
    dropdown.dispatchEvent(new window.MouseEvent("mouseenter"));
    expect(dropdown.classList.contains("open")).toBe(true);

    dropdown.dispatchEvent(new window.MouseEvent("mouseleave"));
    expect(dropdown.classList.contains("open")).toBe(false);
  });

  it("toggles the desktop dropdown on click and suppresses link navigation", () => {
    const event = new window.MouseEvent("click", { bubbles: true, cancelable: true });
    dropdown.dispatchEvent(event);

    expect(dropdown.classList.contains("open")).toBe(true);
    expect(event.defaultPrevented).toBe(true);

    click(dropdown);
    expect(dropdown.classList.contains("open")).toBe(false);
  });

  it("opens the mobile panel from the hamburger and keeps it open for that click", () => {
    click(hamburger);
    expect(mobilePanel.classList.contains("open")).toBe(true);
  });

  it("closes the mobile panel from its close button", () => {
    click(hamburger);
    click(document.querySelector(".mobile-close"));

    expect(mobilePanel.classList.contains("open")).toBe(false);
  });

  it("closes the mobile panel when clicking outside of it", () => {
    click(hamburger);
    click(document.getElementById("animatedText"));

    expect(mobilePanel.classList.contains("open")).toBe(false);
  });

  it("still wires up the mobile panel on pages without a desktop dropdown", () => {
    renderMarkup(
      fixtures.homeMarkup.replace('<div class="dropdown"><a href="#">Collections</a></div>', "")
    );
    installIntersectionObserver();
    installGsap();
    installFileReader();
    loadScript("script.js");
    fireDomContentLoaded();

    click(document.querySelector(".hamburger"));

    expect(document.querySelector(".dropdown")).toBeNull();
    expect(document.querySelector(".mobile-panel").classList.contains("open")).toBe(true);
  });

  it("keeps the mobile panel open when clicking inside it", () => {
    click(hamburger);
    const collToggle = document.querySelector(".mobile-coll-toggle");
    const collMenu = document.querySelector(".mobile-coll-menu");

    click(collToggle);
    expect(mobilePanel.classList.contains("open")).toBe(true);
    expect(collMenu.classList.contains("open")).toBe(true);

    click(collToggle);
    expect(collMenu.classList.contains("open")).toBe(false);
  });
});
