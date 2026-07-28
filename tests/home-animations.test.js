const { setupHomePage } = require("./helpers/pages");

describe("home page typing animation", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("types the brand name one character at a time", () => {
    setupHomePage();
    const target = document.getElementById("animatedText");

    expect(target.textContent).toBe("");

    jest.advanceTimersByTime(200);
    expect(target.textContent).toBe("D");

    jest.advanceTimersByTime(200 * 4);
    expect(target.textContent).toBe("Dream");

    jest.advanceTimersByTime(200 * 4);
    expect(target.textContent).toBe("DreamiArt");
  });

  it("pauses on the full word and then deletes it before typing again", () => {
    setupHomePage();
    const target = document.getElementById("animatedText");

    jest.advanceTimersByTime(200 * 9);
    expect(target.textContent).toBe("DreamiArt");

    // The pause before deleting is longer than a typing step.
    jest.advanceTimersByTime(199);
    expect(target.textContent).toBe("DreamiArt");

    jest.advanceTimersByTime(1200 + 100 * 3);
    expect(target.textContent).toBe("Dreami");

    jest.advanceTimersByTime(100 * 7);
    expect(target.textContent).toBe("");

    jest.advanceTimersByTime(200 * 2);
    expect(target.textContent).toBe("D");
  });
});

describe("home page counters", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("counts up towards each target and appends a plus sign when done", () => {
    setupHomePage();
    const [big, small] = document.querySelectorAll(".counter-number");

    // First tick happens synchronously while the script is loaded.
    expect(big.textContent).toBe("12");
    expect(small.textContent).toBe("1");

    jest.advanceTimersByTime(50);
    expect(big.textContent).toBe("23");

    jest.advanceTimersByTime(50 * 100);
    expect(big.textContent).toBe("120+");
    expect(small.textContent).toBe("4+");
  });

  it("never counts past the target", () => {
    setupHomePage();
    const counters = Array.from(document.querySelectorAll(".counter-number"));

    jest.advanceTimersByTime(50 * 200);

    for (const counter of counters) {
      const target = Number(counter.getAttribute("data-target"));
      expect(Number(counter.textContent.replace("+", ""))).toBe(target);
    }
  });
});

describe("home page service card reveal", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("offsets the cards in a repeating left/right/bottom pattern", () => {
    setupHomePage();
    const cards = Array.from(document.querySelectorAll(".service-card"));

    expect(cards.map(card => card.dataset.animate)).toEqual([
      "left",
      "right",
      "bottom",
      "left"
    ]);
    expect(cards.map(card => card.style.transform)).toEqual([
      "translateX(-60px)",
      "translateX(60px)",
      "translateY(60px)",
      "translateX(-60px)"
    ]);
    expect(cards.every(card => card.style.opacity === "0")).toBe(true);
  });

  it("observes every card with a 20% threshold", () => {
    const { observers } = setupHomePage();
    const cards = Array.from(document.querySelectorAll(".service-card"));

    expect(observers).toHaveLength(1);
    expect(observers[0].options).toEqual({ threshold: 0.2 });
    expect(observers[0].observed).toEqual(cards);
  });

  it("animates a card into place once and stops observing it", () => {
    const { observers } = setupHomePage();
    const [card] = document.querySelectorAll(".service-card");

    observers[0].trigger([card]);

    expect(card.style.transform).toBe("translate(0, 0)");
    expect(card.style.opacity).toBe("1");
    expect(card.style.transition).toBe("all 0.8s ease");
    expect(observers[0].unobserved).toEqual([card]);
  });

  it("leaves cards untouched while they are out of view", () => {
    const { observers } = setupHomePage();
    const [card] = document.querySelectorAll(".service-card");

    observers[0].trigger([card], false);

    expect(card.style.opacity).toBe("0");
    expect(observers[0].unobserved).toEqual([]);
  });
});

describe("home page collection fade in", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const stubTop = (element, top) => {
    element.getBoundingClientRect = () => ({ top });
  };

  it("shows collection items that are inside the viewport on scroll", () => {
    setupHomePage();
    const items = Array.from(document.querySelectorAll(".collection-item"));
    stubTop(items[0], 100);
    stubTop(items[1], window.innerHeight + 500);

    window.dispatchEvent(new window.Event("scroll"));

    expect(items[0].classList.contains("show")).toBe(true);
    expect(items[1].classList.contains("show")).toBe(false);
  });

  it("also runs the fade in check on window load", () => {
    setupHomePage();
    const items = Array.from(document.querySelectorAll(".collection-item"));
    items.forEach(item => stubTop(item, 0));

    window.dispatchEvent(new window.Event("load"));

    expect(items.every(item => item.classList.contains("show"))).toBe(true);
  });
});
