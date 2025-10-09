// ============================
// Dropdown + Mobile Menu Logic
// ============================
document.addEventListener("DOMContentLoaded", () => {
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
  }

  // Mobile menu open/close
  hamburger.addEventListener("click", () => mobilePanel.classList.add("open"));
  mobileClose.addEventListener("click", () => mobilePanel.classList.remove("open"));

  // Click outside mobile menu closes it
  document.addEventListener("click", e => {
    if (!mobilePanel.contains(e.target) && !hamburger.contains(e.target)) {
      mobilePanel.classList.remove("open");
    }
  });

  // Mobile collections dropdown
  mobileCollToggle.addEventListener("click", () => {
    mobileCollMenu.classList.toggle("open");
  });
});


// header complete

const chatToggle = document.getElementById("chatToggle");
const chatBox = document.getElementById("chatBox");
const chatClose = document.getElementById("chatClose");
const sendMessage = document.getElementById("sendMessage");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

const supportEmail = "support@dreamiart.com"; // Aapka Email

// Simple AI Replies
const botReplies = {
  "hello": "Hey! How can I help you today?",
  "hi": "Hey! How can I help you today?",
  "how are you": "I'm good! How can I assist you?",
  "what is dreamiart": "Dreamiart is a 3D Digital Art platform bringing imagination to life.",
  "services": "We provide 3D Art, Animation, Game Design, and Virtual Reality solutions."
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
  if (userText !== "") {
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
  }
});

// Add Message to Chat
function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Floting chat complete


// Typing animation for DreamiArt
const textElement = document.getElementById("animatedText");
const text = "DreamiArt";
let index = 0;
let deleting = false;

function typeAnimation() {
  if (!deleting) {
    textElement.textContent = text.slice(0, index++);
    if (index > text.length) {
      deleting = true;
      setTimeout(typeAnimation, 1200);
      return;
    }
  } else {
    textElement.textContent = text.slice(0, index--);
    if (index < 0) {
      deleting = false;
      index = 0;
    }
  }
  setTimeout(typeAnimation, deleting ? 100 : 200);
}

typeAnimation();

// Typing animation complete  


// Counter Animation Logic with + Sign

const counters = document.querySelectorAll(".counter-number");

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText.replace("+", "");
    const speed = 50; // Animation speed

    if (count < target) {
      counter.innerText = count + Math.ceil((target - count) / 10);
      setTimeout(updateCount, speed);
    } else {
      counter.innerText = target + "+"; // Add + sign at the end
    }
  };

  updateCount();
});


// Counter Animation Logic Complete

// service section start

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".service-card");

  // Directions ka pattern
  const directions = ["left", "right", "bottom"]; 

  cards.forEach((card, index) => {
    // Har card ko ek direction assign karo
    let direction = directions[index % directions.length];  
    card.dataset.animate = direction;

    // Initial position
    if (direction === "left") card.style.transform = "translateX(-60px)";
    if (direction === "right") card.style.transform = "translateX(60px)";
    if (direction === "bottom") card.style.transform = "translateY(60px)";
    card.style.opacity = "0";
  });

  // Intersection Observer for Scroll Animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          let card = entry.target;
          card.style.transition = "all 0.8s ease";
          card.style.transform = "translate(0, 0)";
          card.style.opacity = "1";

          observer.unobserve(card);
        }
      });
    },
    { threshold: 0.2 }
  );

  cards.forEach((card) => observer.observe(card));
});


// blog section start

const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".blog-content");

// Tab switching
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    const activeContent = document.getElementById(`tab-${tab.dataset.tab}`);
    activeContent.classList.add("active");

    // Blog cards animation delay
    const cards = activeContent.querySelectorAll(".blog-card");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add("show");
      }, index * 200);
    });
  });
});

// Scroll animation for section
window.addEventListener("scroll", () => {
  const section = document.getElementById("blog-section");
  const position = section.getBoundingClientRect().top;
  const screenPosition = window.innerHeight / 1.3;

  if (position < screenPosition) {
    section.classList.add("show");
    // Animate default tab cards
    const cards = section.querySelectorAll(".blog-content.active .blog-card");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add("show");
      }, index * 200);
    });
  }
});


// blog section end

// <!-- Portfolio section start  -->

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('portfolio-modal');
  const modalImg = modal.querySelector('.modal-image');
  const closeBtn = modal.querySelector('.modal-close');

  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      modalImg.src = btn.getAttribute('data-img');
      modal.classList.add('active');
    });
  });

  closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', e => { if(e.target===modal) modal.classList.remove('active'); });

  // GSAP Scroll Animations
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".portfolio-header", {
    y:-50, opacity:0, duration:1, ease:"power3.out",
    scrollTrigger:{ trigger:".portfolio-header", start:"top 85%" }
  });

  gsap.from(".portfolio-item", {
    y:60, opacity:0, duration:1, stagger:0.2, ease:"power3.out",
    scrollTrigger:{ trigger:".portfolio-grid", start:"top 85%" }
  });
});


// <!-- Portfolio section end  -->

// collection section start

// Fade-in animation for items
const items = document.querySelectorAll('.collection-item');

function fadeInItems() {
  items.forEach(item => {
    const rect = item.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100) {
      item.classList.add('show');
    }
  });
}

window.addEventListener('scroll', fadeInItems);
window.addEventListener('load', fadeInItems);



const form = document.getElementById("enrollForm");
const imageInput = document.getElementById("imageUpload");
const previewContainer = document.getElementById("previewContainer");
const successMessage = document.getElementById("successMessage");
const errorMsg = document.getElementById("errorMsg");

let uploadedImages = [];

imageInput.addEventListener("change", function () {
  const file = this.files[0];
  errorMsg.textContent = "";

  if (!file) return;

  if (uploadedImages.length >= 3) {
    errorMsg.textContent = "❌ You can upload only 3 images.";
    this.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    uploadedImages.push(file);

    const img = document.createElement("img");
    img.src = e.target.result;
    img.style.animationDelay = `${uploadedImages.length * 0.1}s`;
    previewContainer.appendChild(img);
  };
  reader.readAsDataURL(file);

  this.value = "";
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  errorMsg.textContent = "";
  successMessage.style.display = "none";

  if (uploadedImages.length !== 3) {
    errorMsg.textContent = "❌ Please upload exactly 3 images before submitting.";
    return;
  }

  successMessage.textContent = "✅ Form submitted successfully!";
  successMessage.style.display = "block";

  uploadedImages = [];
  previewContainer.innerHTML = "";
  form.reset();

  setTimeout(() => {
    successMessage.style.display = "none";
  }, 4000);
});





// Newsletter Message Animation
const formNews = document.getElementById("newsletterForm");
const msg = document.getElementById("subscribeMsg");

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

// Fade animation
const style = document.createElement("style");
style.textContent = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);























