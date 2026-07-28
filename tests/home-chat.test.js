const { setupHomePage } = require("./helpers/pages");
const { click } = require("./helpers/setup-page");

const BOT_DELAY = 600;

describe("home page support chat", () => {
  let chatBox;
  let chatInput;
  let chatMessages;

  beforeEach(() => {
    jest.useFakeTimers();
    setupHomePage();
    chatBox = document.getElementById("chatBox");
    chatInput = document.getElementById("chatInput");
    chatMessages = document.getElementById("chatMessages");
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const send = text => {
    chatInput.value = text;
    click(document.getElementById("sendMessage"));
  };

  const messages = () =>
    Array.from(chatMessages.children).map(node => ({
      text: node.textContent,
      classes: Array.from(node.classList)
    }));

  it("opens and closes the chat box", () => {
    click(document.getElementById("chatToggle"));
    expect(chatBox.style.display).toBe("flex");

    click(document.getElementById("chatClose"));
    expect(chatBox.style.display).toBe("none");
  });

  it("appends the user message, clears the input and answers known questions", () => {
    send("Hello");

    expect(messages()).toEqual([{ text: "hello", classes: ["message", "user"] }]);
    expect(chatInput.value).toBe("");

    jest.advanceTimersByTime(BOT_DELAY);

    expect(messages()[1]).toEqual({
      text: "Hey! How can I help you today?",
      classes: ["message", "bot"]
    });
  });

  it("answers every canned question", () => {
    const expected = {
      hello: "Hey! How can I help you today?",
      hi: "Hey! How can I help you today?",
      "how are you": "I'm good! How can I assist you?",
      "what is dreamiart":
        "Dreamiart is a 3D Digital Art platform bringing imagination to life.",
      services:
        "We provide 3D Art, Animation, Game Design, and Virtual Reality solutions."
    };

    for (const [question, answer] of Object.entries(expected)) {
      chatMessages.innerHTML = "";
      send(question);
      jest.advanceTimersByTime(BOT_DELAY);

      expect(chatMessages.children[1].textContent).toBe(answer);
    }
  });

  it("falls back to the support email for unknown questions", () => {
    send("do you ship to mars");
    jest.advanceTimersByTime(BOT_DELAY);

    expect(chatMessages.children[1].textContent).toBe(
      "I am not sure about that. For more information, please contact us at: support@dreamiart.com"
    );
  });

  it("does not reply before the bot delay elapses", () => {
    send("hello");
    jest.advanceTimersByTime(BOT_DELAY - 1);

    expect(chatMessages.children).toHaveLength(1);
  });

  it("ignores empty and whitespace only messages", () => {
    send("   ");
    jest.advanceTimersByTime(BOT_DELAY);

    expect(chatMessages.children).toHaveLength(0);
    expect(chatInput.value).toBe("   ");
  });

  it("keeps the transcript scrolled to the newest message", () => {
    Object.defineProperty(chatMessages, "scrollHeight", {
      configurable: true,
      value: 420
    });

    send("hi");

    expect(chatMessages.scrollTop).toBe(420);
  });
});
