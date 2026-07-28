const fixtures = require("./helpers/fixtures");
const { setupAboutPage } = require("./helpers/pages");
const {
  click,
  fireDomContentLoaded,
  installCanvas,
  loadScript,
  renderMarkup
} = require("./helpers/setup-page");

describe("about page shared widgets", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    setupAboutPage();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("wires up the mobile navigation", () => {
    const mobilePanel = document.querySelector(".mobile-panel");

    click(document.querySelector(".hamburger"));
    expect(mobilePanel.classList.contains("open")).toBe(true);

    click(document.querySelector(".mobile-close"));
    expect(mobilePanel.classList.contains("open")).toBe(false);
  });

  it("toggles the desktop dropdown and the mobile collections menu", () => {
    const dropdown = document.querySelector(".dropdown");
    const collMenu = document.querySelector(".mobile-coll-menu");

    dropdown.dispatchEvent(new window.MouseEvent("mouseenter"));
    expect(dropdown.classList.contains("open")).toBe(true);
    dropdown.dispatchEvent(new window.MouseEvent("mouseleave"));
    expect(dropdown.classList.contains("open")).toBe(false);

    click(dropdown);
    expect(dropdown.classList.contains("open")).toBe(true);

    click(document.querySelector(".mobile-coll-toggle"));
    expect(collMenu.classList.contains("open")).toBe(true);
  });

  it("opens and closes the chat box", () => {
    const chatBox = document.getElementById("chatBox");

    click(document.getElementById("chatToggle"));
    expect(chatBox.style.display).toBe("flex");

    click(document.getElementById("chatClose"));
    expect(chatBox.style.display).toBe("none");
  });

  it("answers chat questions and falls back to the support email", () => {
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    chatInput.value = "services";
    click(document.getElementById("sendMessage"));
    jest.advanceTimersByTime(600);

    expect(chatMessages.children[1].textContent).toBe(
      "We provide 3D Art, Animation, Game Design, and Virtual Reality solutions."
    );

    chatInput.value = "who painted this";
    click(document.getElementById("sendMessage"));
    jest.advanceTimersByTime(600);

    expect(chatMessages.children[3].textContent).toContain("support@dreamiart.com");
  });

  it("ignores whitespace only chat messages", () => {
    document.getElementById("chatInput").value = "   ";

    click(document.getElementById("sendMessage"));
    jest.advanceTimersByTime(600);

    expect(document.getElementById("chatMessages").children).toHaveLength(0);
  });

  it("confirms the newsletter subscription", () => {
    const newsletterForm = document.getElementById("newsletterForm");
    const subscribeMsg = document.getElementById("subscribeMsg");

    newsletterForm.dispatchEvent(
      new window.Event("submit", { bubbles: true, cancelable: true })
    );

    expect(subscribeMsg.textContent).toBe("✅ Subscribed Successfully!");
    expect(subscribeMsg.style.display).toBe("block");

    jest.advanceTimersByTime(4000);
    expect(subscribeMsg.style.display).toBe("none");
  });
});

describe("about page without a desktop dropdown", () => {
  it("still wires up the mobile navigation", () => {
    renderMarkup(
      fixtures.aboutMarkup.replace(
        '<div class="dropdown"><a href="#">Collections</a></div>',
        ""
      )
    );
    installCanvas();
    loadScript("about/script.js");
    fireDomContentLoaded();

    click(document.querySelector(".hamburger"));

    expect(document.querySelector(".dropdown")).toBeNull();
    expect(document.querySelector(".mobile-panel").classList.contains("open")).toBe(true);
  });
});

describe("about page hero background animation", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("sizes the canvas to the viewport", () => {
    setupAboutPage();
    const canvas = document.getElementById("bg-animation");

    expect(canvas.width).toBe(window.innerWidth);
    expect(canvas.height).toBe(window.innerHeight);
  });

  it("draws 50 particles per frame and keeps requesting frames", () => {
    const { context, requestAnimationFrame } = setupAboutPage();

    expect(requestAnimationFrame).toHaveBeenCalledTimes(1);
    expect(context.clearRect).toHaveBeenCalledWith(0, 0, canvasWidth(), canvasHeight());
    expect(context.arc).toHaveBeenCalledTimes(50);
    expect(context.fill).toHaveBeenCalledTimes(50);
    expect(context.fillStyle).toBe("rgba(255, 20, 147, 0.6)");

    // Running the next frame draws the same particle set again.
    const [animate] = requestAnimationFrame.mock.calls[0];
    animate();
    expect(context.arc).toHaveBeenCalledTimes(100);
  });

  it("moves every particle between frames", () => {
    const { context, requestAnimationFrame } = setupAboutPage();
    const [animate] = requestAnimationFrame.mock.calls[0];

    const firstFrame = context.arc.mock.calls.slice(0, 50);
    animate();
    const secondFrame = context.arc.mock.calls.slice(50, 100);

    expect(secondFrame).toHaveLength(50);
    expect(secondFrame).not.toEqual(firstFrame);
  });

  it("reverses a particle that runs past the left or top edge", () => {
    jest.spyOn(Math, "random").mockReturnValue(0);
    const { context, requestAnimationFrame } = setupAboutPage();
    const [animate] = requestAnimationFrame.mock.calls[0];

    // All particles start at (0, 0) with a negative velocity of -0.5px.
    expect(context.arc.mock.calls[0].slice(0, 2)).toEqual([0, 0]);

    animate();
    expect(context.arc.mock.calls[50].slice(0, 2)).toEqual([-0.5, -0.5]);

    // The velocity flipped, so the next frame brings them back inside.
    animate();
    expect(context.arc.mock.calls[100].slice(0, 2)).toEqual([0, 0]);

    Math.random.mockRestore();
  });

  it("reverses a particle that runs past the right or bottom edge", () => {
    jest.spyOn(Math, "random").mockReturnValue(0.9999999);
    const { context, requestAnimationFrame } = setupAboutPage();
    const [animate] = requestAnimationFrame.mock.calls[0];
    const [startX, startY] = context.arc.mock.calls[0];

    expect(startX).toBeGreaterThan(canvasWidth() - 1);
    expect(startY).toBeGreaterThan(canvasHeight() - 1);

    animate();
    const [outsideX, outsideY] = context.arc.mock.calls[50];
    expect(outsideX).toBeGreaterThan(canvasWidth());
    expect(outsideY).toBeGreaterThan(canvasHeight());

    animate();
    const [backX, backY] = context.arc.mock.calls[100];
    expect(backX).toBeLessThan(outsideX);
    expect(backY).toBeLessThan(outsideY);

    Math.random.mockRestore();
  });
});

function canvasWidth() {
  return document.getElementById("bg-animation").width;
}

function canvasHeight() {
  return document.getElementById("bg-animation").height;
}
