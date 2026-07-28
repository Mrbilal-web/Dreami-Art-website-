const { setupHomePage } = require("./helpers/pages");
const { click } = require("./helpers/setup-page");

describe("home page blog tabs", () => {
  let tabs;
  let contents;

  beforeEach(() => {
    jest.useFakeTimers();
    setupHomePage();
    tabs = Array.from(document.querySelectorAll(".tab"));
    contents = Array.from(document.querySelectorAll(".blog-content"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("moves the active state to the clicked tab and its panel", () => {
    click(tabs[1]);

    expect(tabs.map(tab => tab.classList.contains("active"))).toEqual([false, true]);
    expect(contents.map(content => content.classList.contains("active"))).toEqual([
      false,
      true
    ]);
  });

  it("staggers the cards of the newly opened panel by 200ms each", () => {
    click(tabs[0]);
    const cards = Array.from(document.querySelectorAll("#tab-1 .blog-card"));

    expect(cards.map(card => card.classList.contains("show"))).toEqual([false, false]);

    jest.advanceTimersByTime(0);
    expect(cards.map(card => card.classList.contains("show"))).toEqual([true, false]);

    jest.advanceTimersByTime(200);
    expect(cards.map(card => card.classList.contains("show"))).toEqual([true, true]);
  });

  it("only animates the cards of the tab that was opened", () => {
    click(tabs[1]);
    jest.advanceTimersByTime(1000);

    expect(
      Array.from(document.querySelectorAll("#tab-2 .blog-card")).every(card =>
        card.classList.contains("show")
      )
    ).toBe(true);
    expect(
      Array.from(document.querySelectorAll("#tab-1 .blog-card")).some(card =>
        card.classList.contains("show")
      )
    ).toBe(false);
  });
});

describe("home page blog scroll reveal", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const stubSectionTop = top => {
    document.getElementById("blog-section").getBoundingClientRect = () => ({ top });
  };

  it("reveals the section and its active cards once it scrolls into view", () => {
    setupHomePage();
    const section = document.getElementById("blog-section");
    stubSectionTop(10);

    window.dispatchEvent(new window.Event("scroll"));
    jest.advanceTimersByTime(1000);

    expect(section.classList.contains("show")).toBe(true);
    expect(
      Array.from(section.querySelectorAll(".blog-content.active .blog-card")).every(
        card => card.classList.contains("show")
      )
    ).toBe(true);
  });

  it("stays hidden while the section is below the trigger point", () => {
    setupHomePage();
    const section = document.getElementById("blog-section");
    stubSectionTop(window.innerHeight);

    window.dispatchEvent(new window.Event("scroll"));
    jest.advanceTimersByTime(1000);

    expect(section.classList.contains("show")).toBe(false);
    expect(
      Array.from(section.querySelectorAll(".blog-card")).some(card =>
        card.classList.contains("show")
      )
    ).toBe(false);
  });
});
