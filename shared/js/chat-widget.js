// ============================
// Floating Support Chat Widget
// ============================
(() => {
  const chatToggle = document.getElementById("chatToggle");
  const chatBox = document.getElementById("chatBox");
  const chatClose = document.getElementById("chatClose");
  const sendMessage = document.getElementById("sendMessage");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  if (!chatToggle || !chatBox || !chatClose || !sendMessage || !chatInput || !chatMessages) return;

  const supportEmail = "support@dreamiart.com";

  // Simple AI Replies
  const botReplies = {
    "hello": "Hey! How can I help you today?",
    "hi": "Hey! How can I help you today?",
    "how are you": "I'm good! How can I assist you?",
    "what is dreamiart": "Dreamiart is a 3D Digital Art platform bringing imagination to life.",
    "services": "We provide 3D Art, Animation, Game Design, and Virtual Reality solutions."
  };

  // Add Message to Chat
  function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.innerText = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Open Chat
  chatToggle.addEventListener("click", () => {
    chatBox.style.display = "flex";
  });

  // Close Chat
  chatClose.addEventListener("click", () => {
    chatBox.style.display = "none";
  });

  // Send Message
  sendMessage.addEventListener("click", () => {
    const userText = chatInput.value.trim().toLowerCase();
    if (userText === "") return;

    addMessage(userText, "user");
    chatInput.value = "";

    setTimeout(() => {
      if (botReplies[userText]) {
        // Known question → give predefined reply
        addMessage(botReplies[userText], "bot");
      } else {
        // Unknown question → give email reply
        addMessage(`I am not sure about that. For more information, please contact us at: ${supportEmail}`, "bot");
      }
    }, 600);
  });
})();
