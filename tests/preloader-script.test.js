const { setupPreloaderPage } = require("./helpers/pages");

describe("preloader", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    setupPreloaderPage();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("keeps the preloader visible for the simulated loading delay", () => {
    jest.advanceTimersByTime(1999);

    expect(document.getElementById("preloader").classList.contains("hidden")).toBe(false);
    expect(document.body.classList.contains("loading")).toBe(true);
    expect(document.getElementById("main-content").style.display).toBe("none");
  });

  it("hides the preloader and shows the page after two seconds", () => {
    jest.advanceTimersByTime(2000);

    expect(document.getElementById("preloader").classList.contains("hidden")).toBe(true);
    expect(document.body.classList.contains("loading")).toBe(false);
    expect(document.getElementById("main-content").style.display).toBe("block");
  });

  it("does nothing before DOMContentLoaded fires", () => {
    setupPreloaderPage({ domContentLoaded: false });

    jest.advanceTimersByTime(5000);

    expect(document.getElementById("preloader").classList.contains("hidden")).toBe(false);
  });
});
