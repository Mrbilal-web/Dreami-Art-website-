const fixtures = require("./helpers/fixtures");
const { setupServicePage } = require("./helpers/pages");
const {
  click,
  fireDomContentLoaded,
  loadScript,
  renderMarkup
} = require("./helpers/setup-page");

describe("service page shared widgets", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    setupServicePage();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("toggles the mobile collections menu", () => {
    const collMenu = document.querySelector(".mobile-coll-menu");

    click(document.querySelector(".mobile-coll-toggle"));
    expect(collMenu.classList.contains("open")).toBe(true);

    click(document.querySelector(".mobile-coll-toggle"));
    expect(collMenu.classList.contains("open")).toBe(false);
  });

  it("toggles the desktop dropdown on hover and click", () => {
    const dropdown = document.querySelector(".dropdown");

    dropdown.dispatchEvent(new window.MouseEvent("mouseenter"));
    expect(dropdown.classList.contains("open")).toBe(true);
    dropdown.dispatchEvent(new window.MouseEvent("mouseleave"));
    expect(dropdown.classList.contains("open")).toBe(false);

    click(dropdown);
    expect(dropdown.classList.contains("open")).toBe(true);
  });

  it("opens the chat box and echoes the trimmed lowercase question", () => {
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    click(document.getElementById("chatToggle"));
    expect(document.getElementById("chatBox").style.display).toBe("flex");

    chatInput.value = "  How Are You  ";
    click(document.getElementById("sendMessage"));

    expect(chatMessages.children[0].textContent).toBe("how are you");

    jest.advanceTimersByTime(600);
    expect(chatMessages.children[1].textContent).toBe("I'm good! How can I assist you?");

    click(document.getElementById("chatClose"));
    expect(document.getElementById("chatBox").style.display).toBe("none");
  });

  it("points unknown questions at the support email", () => {
    const chatMessages = document.getElementById("chatMessages");
    document.getElementById("chatInput").value = "can I get a refund";

    click(document.getElementById("sendMessage"));
    jest.advanceTimersByTime(600);

    expect(chatMessages.children[1].textContent).toBe(
      "I am not sure about that. For more information, please contact us at: support@dreamiart.com"
    );
  });

  it("ignores whitespace only chat messages", () => {
    document.getElementById("chatInput").value = "   ";

    click(document.getElementById("sendMessage"));
    jest.advanceTimersByTime(600);

    expect(document.getElementById("chatMessages").children).toHaveLength(0);
  });

  it("confirms the newsletter subscription and injects the fadeIn keyframes", () => {
    document.getElementById("newsletterForm").dispatchEvent(
      new window.Event("submit", { bubbles: true, cancelable: true })
    );

    expect(document.getElementById("subscribeMsg").style.display).toBe("block");
    expect(document.head.querySelector("style").textContent).toContain(
      "@keyframes fadeIn"
    );

    jest.advanceTimersByTime(4000);
    expect(document.getElementById("subscribeMsg").style.display).toBe("none");
  });
});

describe("service page without a desktop dropdown", () => {
  it("still wires up the mobile navigation", () => {
    renderMarkup(
      fixtures.serviceMarkup.replace(
        '<div class="dropdown"><a href="#">Collections</a></div>',
        ""
      )
    );
    loadScript("service/script.js");
    fireDomContentLoaded();

    click(document.querySelector(".hamburger"));

    expect(document.querySelector(".dropdown")).toBeNull();
    expect(document.querySelector(".mobile-panel").classList.contains("open")).toBe(true);
  });
});

describe("service page scroll reveal", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    setupServicePage();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const stubTop = (selector, top) => {
    document.querySelector(selector).getBoundingClientRect = () => ({ top });
  };

  it("reveals cards, steps and price cards once they pass 85% of the viewport", () => {
    stubTop(".service-card", window.innerHeight * 0.85 - 1);
    stubTop(".step", 0);
    stubTop(".price-card", window.innerHeight);

    window.dispatchEvent(new window.Event("scroll"));

    expect(document.querySelector(".service-card").classList.contains("show")).toBe(true);
    expect(document.querySelector(".step").classList.contains("show")).toBe(true);
    expect(document.querySelector(".price-card").classList.contains("show")).toBe(false);
  });

  it("keeps everything hidden until the first scroll event", () => {
    expect(
      Array.from(document.querySelectorAll(".service-card, .step, .price-card")).some(
        el => el.classList.contains("show")
      )
    ).toBe(false);
  });
});

describe("service page button ripple", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    setupServicePage();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("tracks the pointer position relative to the button", () => {
    const btn = document.querySelector(".btn");
    btn.getBoundingClientRect = () => ({ left: 20, top: 10 });

    btn.dispatchEvent(
      new window.MouseEvent("mousemove", { clientX: 50, clientY: 35, bubbles: true })
    );

    expect(btn.style.getPropertyValue("--xPos")).toBe("30px");
    expect(btn.style.getPropertyValue("--yPos")).toBe("25px");
  });
});
