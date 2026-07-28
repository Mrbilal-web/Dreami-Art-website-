const { setupHomePage } = require("./helpers/pages");
const { click } = require("./helpers/setup-page");

describe("home page portfolio modal", () => {
  let modal;
  let modalImage;

  beforeEach(() => {
    jest.useFakeTimers();
    setupHomePage();
    modal = document.getElementById("portfolio-modal");
    modalImage = modal.querySelector(".modal-image");
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("opens the modal with the image of the clicked item", () => {
    const [first, second] = document.querySelectorAll(".view-btn");

    click(first);
    expect(modal.classList.contains("active")).toBe(true);
    expect(modalImage.getAttribute("src")).toBe(first.getAttribute("data-img"));

    click(second);
    expect(modalImage.getAttribute("src")).toBe(second.getAttribute("data-img"));
  });

  it("closes the modal from the close button", () => {
    click(document.querySelector(".view-btn"));
    click(modal.querySelector(".modal-close"));

    expect(modal.classList.contains("active")).toBe(false);
  });

  it("closes the modal when clicking the backdrop", () => {
    click(document.querySelector(".view-btn"));
    click(modal);

    expect(modal.classList.contains("active")).toBe(false);
  });

  it("keeps the modal open when clicking the image itself", () => {
    click(document.querySelector(".view-btn"));
    click(modalImage);

    expect(modal.classList.contains("active")).toBe(true);
  });
});

describe("home page portfolio scroll animations", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("registers ScrollTrigger and animates the header and the items", () => {
    const { gsap, ScrollTrigger } = setupHomePage();

    expect(gsap.registerPlugin).toHaveBeenCalledWith(ScrollTrigger);
    expect(gsap.from).toHaveBeenCalledTimes(2);

    const [headerTarget, headerVars] = gsap.from.mock.calls[0];
    expect(headerTarget).toBe(".portfolio-header");
    expect(headerVars.scrollTrigger).toEqual({
      trigger: ".portfolio-header",
      start: "top 85%"
    });

    const [itemTarget, itemVars] = gsap.from.mock.calls[1];
    expect(itemTarget).toBe(".portfolio-item");
    expect(itemVars.stagger).toBe(0.2);
    expect(itemVars.scrollTrigger).toEqual({
      trigger: ".portfolio-grid",
      start: "top 85%"
    });
  });
});
