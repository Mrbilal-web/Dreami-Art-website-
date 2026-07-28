// Requires js/da-utils.js (daOnReady / daRequire / daWarn) to be loaded first.

// ============================
// Dropdown + Mobile Menu Logic
// ============================
daOnReady("Navigation menu", () => {
  const dropdown = document.querySelector(".dropdown");
  const hamburger = document.querySelector(".hamburger");
  const mobilePanel = document.querySelector(".mobile-panel");
  const mobileClose = document.querySelector(".mobile-close");
  const mobileCollToggle = document.querySelector(".mobile-coll-toggle");
  const mobileCollMenu = document.querySelector(".mobile-coll-menu");

  // Desktop dropdown (hover + click)
  if (dropdown) {
    dropdown.addEventListener("mouseenter", () => dropdown.classList.add("open"));
    dropdown.addEventListener("mouseleave", () => dropdown.classList.remove("open"));
    dropdown.addEventListener("click", e => {
      e.preventDefault();
      dropdown.classList.toggle("open");
    });
  } else {
    daWarn("Desktop dropdown not found; hover menu disabled.");
  }

  if (daRequire({ hamburger, mobilePanel, mobileClose }, "Mobile menu")) {
    hamburger.addEventListener("click", () => mobilePanel.classList.add("open"));
    mobileClose.addEventListener("click", () => mobilePanel.classList.remove("open"));

    // Click outside mobile menu closes it
    document.addEventListener("click", e => {
      if (!mobilePanel.contains(e.target) && !hamburger.contains(e.target)) {
        mobilePanel.classList.remove("open");
      }
    });
  }

  // Mobile collections dropdown
  if (daRequire({ mobileCollToggle, mobileCollMenu }, "Mobile collections dropdown")) {
    mobileCollToggle.addEventListener("click", () => {
      mobileCollMenu.classList.toggle("open");
    });
  }
});


// header complete

const supportEmail = "support@dreamiart.com"; // Aapka Email

// Simple AI Replies
const botReplies = {
  "hello": "Hey! How can I help you today?",
  "hi": "Hey! How can I help you today?",
  "how are you": "I'm good! How can I assist you?",
  "what is dreamiart": "Dreamiart is a 3D Digital Art platform bringing imagination to life.",
  "services": "We provide 3D Art, Animation, Game Design, and Virtual Reality solutions."
};

daOnReady("Support chat", () => {
  const chatToggle = document.getElementById("chatToggle");
  const chatBox = document.getElementById("chatBox");
  const chatClose = document.getElementById("chatClose");
  const sendMessage = document.getElementById("sendMessage");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  if (!daRequire({ chatToggle, chatBox, chatClose, sendMessage, chatInput, chatMessages }, "Support chat")) return;

  // Add Message to Chat
  const addMessage = (text, sender) => {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.innerText = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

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
      if (Object.prototype.hasOwnProperty.call(botReplies, userText)) {
        // Known question → give predefined reply
        addMessage(botReplies[userText], "bot");
      } else {
        // Unknown question → give email reply
        addMessage(`I am not sure about that. For more information, please contact us at: ${supportEmail}`, "bot");
      }
    }, 600);
  });
});

// Floting chat complete
















// Simple background animation for hero section
daOnReady('Hero background animation', () => {
  const canvas = document.getElementById('bg-animation');
  if (!daRequire({ 'bg-animation': canvas }, 'Hero background animation')) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    daWarn('2D canvas context unavailable; hero background animation skipped.');
    return;
  }

  canvas.width = innerWidth;
  canvas.height = innerHeight;

  const particles = [];
  for (let i = 0; i < 50; i++) {
    particles.push({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      radius: Math.random() * 3,
      color: 'rgba(255, 20, 147, 0.6)',
      dx: (Math.random() - 0.5) * 1,
      dy: (Math.random() - 0.5) * 1,
    });
  }

  const animate = () => {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
  };

  animate();
});





































// footer section start

// Newsletter Message Animation
daOnReady("Newsletter form", () => {
  const formNews = document.getElementById("newsletterForm");
  const msg = document.getElementById("subscribeMsg");

  if (!daRequire({ newsletterForm: formNews, subscribeMsg: msg }, "Newsletter form")) return;

  formNews.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "✅ Subscribed Successfully!";
    msg.style.display = "block";
    msg.style.animation = "fadeIn 0.8s ease";

    setTimeout(() => {
      msg.style.display = "none";
    }, 4000);

    formNews.reset();
  });
});

// Fade animation
const style = document.createElement("style");
style.textContent = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);

// footer section end 