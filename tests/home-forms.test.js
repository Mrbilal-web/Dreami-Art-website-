const { setupHomePage } = require("./helpers/pages");
const { selectFile } = require("./helpers/setup-page");

const makeFile = name => new window.File(["x"], name, { type: "image/png" });

describe("home page enrollment form", () => {
  let readers;
  let form;
  let imageInput;
  let previewContainer;
  let errorMsg;
  let successMessage;

  beforeEach(() => {
    jest.useFakeTimers();
    ({ readers } = setupHomePage());
    form = document.getElementById("enrollForm");
    imageInput = document.getElementById("imageUpload");
    previewContainer = document.getElementById("previewContainer");
    errorMsg = document.getElementById("errorMsg");
    successMessage = document.getElementById("successMessage");
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const upload = name => {
    selectFile(imageInput, makeFile(name));
    readers[readers.length - 1].flush();
  };

  const submit = () => {
    const event = new window.Event("submit", { bubbles: true, cancelable: true });
    form.dispatchEvent(event);
    return event;
  };

  it("previews an uploaded image and clears the input for the next pick", () => {
    upload("first.png");

    const previews = previewContainer.querySelectorAll("img");
    expect(previews).toHaveLength(1);
    expect(previews[0].getAttribute("src")).toBe("data:image/png;base64,first.png");
    expect(previews[0].style.animationDelay).toBe("0.1s");
    expect(imageInput.value).toBe("");
    expect(errorMsg.textContent).toBe("");
  });

  it("staggers the animation delay of each preview", () => {
    upload("a.png");
    upload("b.png");
    upload("c.png");

    expect(
      Array.from(previewContainer.querySelectorAll("img")).map(
        img => img.style.animationDelay
      )
    ).toEqual(["0.1s", "0.2s", "0.30000000000000004s"]);
  });

  it("rejects a fourth image", () => {
    upload("a.png");
    upload("b.png");
    upload("c.png");

    selectFile(imageInput, makeFile("d.png"));

    expect(errorMsg.textContent).toBe("❌ You can upload only 3 images.");
    expect(previewContainer.querySelectorAll("img")).toHaveLength(3);
    expect(readers).toHaveLength(3);
  });

  it("ignores a change event without a selected file", () => {
    Object.defineProperty(imageInput, "files", { configurable: true, value: [] });
    imageInput.dispatchEvent(new window.Event("change"));

    expect(readers).toHaveLength(0);
    expect(previewContainer.querySelectorAll("img")).toHaveLength(0);
  });

  it("blocks submission until exactly three images are uploaded", () => {
    upload("a.png");

    const event = submit();

    expect(event.defaultPrevented).toBe(true);
    expect(errorMsg.textContent).toBe(
      "❌ Please upload exactly 3 images before submitting."
    );
    expect(successMessage.style.display).toBe("none");
  });

  it("shows a success message and resets the form once three images are uploaded", () => {
    upload("a.png");
    upload("b.png");
    upload("c.png");

    submit();

    expect(errorMsg.textContent).toBe("");
    expect(successMessage.textContent).toBe("✅ Form submitted successfully!");
    expect(successMessage.style.display).toBe("block");
    expect(previewContainer.innerHTML).toBe("");
  });

  it("hides the success message after four seconds", () => {
    upload("a.png");
    upload("b.png");
    upload("c.png");
    submit();

    jest.advanceTimersByTime(3999);
    expect(successMessage.style.display).toBe("block");

    jest.advanceTimersByTime(1);
    expect(successMessage.style.display).toBe("none");
  });

  it("requires three new images again after a successful submission", () => {
    upload("a.png");
    upload("b.png");
    upload("c.png");
    submit();

    submit();

    expect(errorMsg.textContent).toBe(
      "❌ Please upload exactly 3 images before submitting."
    );
  });
});

describe("home page newsletter form", () => {
  let newsletterForm;
  let subscribeMsg;

  beforeEach(() => {
    jest.useFakeTimers();
    setupHomePage();
    newsletterForm = document.getElementById("newsletterForm");
    subscribeMsg = document.getElementById("subscribeMsg");
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("confirms the subscription, resets the form and hides the message later", () => {
    newsletterForm.querySelector("input").value = "fan@example.com";

    const event = new window.Event("submit", { bubbles: true, cancelable: true });
    newsletterForm.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(subscribeMsg.textContent).toBe("✅ Subscribed Successfully!");
    expect(subscribeMsg.style.display).toBe("block");
    expect(subscribeMsg.style.animation).toBe("fadeIn 0.8s ease");
    expect(newsletterForm.querySelector("input").value).toBe("");

    jest.advanceTimersByTime(4000);
    expect(subscribeMsg.style.display).toBe("none");
  });

  it("injects the fadeIn keyframes into the document head", () => {
    const styles = document.head.querySelectorAll("style");

    expect(styles).toHaveLength(1);
    expect(styles[0].textContent).toContain("@keyframes fadeIn");
  });
});
