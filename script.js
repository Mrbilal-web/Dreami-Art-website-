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


// Typing animation for DreamiArt
daOnReady("Typing animation", () => {
  const textElement = document.getElementById("animatedText");
  if (!daRequire({ animatedText: textElement }, "Typing animation")) return;

  const text = "DreamiArt";
  let index = 0;
  let deleting = false;

  const typeAnimation = () => {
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
  };

  typeAnimation();
});

// Typing animation complete  


// Counter Animation Logic with + Sign

daOnReady("Counter animation", () => {
  const counters = document.querySelectorAll(".counter-number");
  if (!counters.length) {
    daWarn("Counter animation skipped, no .counter-number elements found.");
    return;
  }

  counters.forEach(counter => {
    const target = Number(counter.getAttribute("data-target"));
    if (!Number.isFinite(target)) {
      daWarn(`Counter skipped, invalid data-target: "${counter.getAttribute("data-target")}".`);
      return;
    }

    const updateCount = () => {
      const count = Number(counter.innerText.replace("+", "")) || 0;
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
});


// Counter Animation Logic Complete

// service section start

daOnReady("Service card animation", () => {
  const cards = document.querySelectorAll(".service-card");
  if (!cards.length) {
    daWarn("Service card animation skipped, no .service-card elements found.");
    return;
  }

  // Without IntersectionObserver the cards would stay hidden at opacity 0.
  if (typeof IntersectionObserver !== "function") {
    daWarn("IntersectionObserver unavailable; service cards shown without animation.");
    return;
  }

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

daOnReady("Blog section", () => {
  const tabs = document.querySelectorAll(".tab");
  const contents = document.querySelectorAll(".blog-content");
  const section = document.getElementById("blog-section");

  const revealCards = cards => {
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add("show");
      }, index * 200);
    });
  };

  // Tab switching
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const activeContent = document.getElementById(`tab-${tab.dataset.tab}`);
      if (!activeContent) {
        daWarn(`Blog tab "${tab.dataset.tab}" has no matching #tab-${tab.dataset.tab} panel; ignoring click.`);
        return;
      }

      tabs.forEach(t => t.classList.remove("active"));
      contents.forEach(c => c.classList.remove("active"));

      tab.classList.add("active");
      activeContent.classList.add("active");

      // Blog cards animation delay
      revealCards(activeContent.querySelectorAll(".blog-card"));
    });
  });

  // Scroll animation for section
  if (!daRequire({ "blog-section": section }, "Blog scroll animation")) return;

  const onScroll = () => {
    const position = section.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;

    if (position < screenPosition) {
      section.classList.add("show");
      // Animate default tab cards
      revealCards(section.querySelectorAll(".blog-content.active .blog-card"));
    }
  };

  window.addEventListener("scroll", onScroll);
});


// blog section end

// <!-- Portfolio section start  -->

daOnReady('Portfolio modal', () => {
  const modal = document.getElementById('portfolio-modal');
  const modalImg = modal && modal.querySelector('.modal-image');
  const closeBtn = modal && modal.querySelector('.modal-close');

  if (!daRequire({ 'portfolio-modal': modal, '.modal-image': modalImg, '.modal-close': closeBtn }, 'Portfolio modal')) return;

  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-img');
      if (!src) {
        daWarn('Portfolio button has no data-img attribute; not opening modal.');
        return;
      }
      modalImg.src = src;
      modal.classList.add('active');
    });
  });

  modalImg.addEventListener('error', () => daWarn(`Portfolio image failed to load: ${modalImg.getAttribute('src')}`));

  closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', e => { if(e.target===modal) modal.classList.remove('active'); });
});

// GSAP Scroll Animations (skipped when the GSAP bundle is not loaded)
daOnReady('Portfolio GSAP animations', () => {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    daWarn('GSAP/ScrollTrigger not loaded; portfolio scroll animations skipped.');
    return;
  }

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
daOnReady('Collection fade-in', () => {
  const items = document.querySelectorAll('.collection-item');
  if (!items.length) {
    daWarn('Collection fade-in skipped, no .collection-item elements found.');
    return;
  }

  const fadeInItems = () => {
    items.forEach(item => {
      const rect = item.getBoundingClientRect();
      if(rect.top < window.innerHeight - 100) {
        item.classList.add('show');
      }
    });
  };

  window.addEventListener('scroll', fadeInItems);
  window.addEventListener('load', fadeInItems);
  fadeInItems();
});



daOnReady("Enrolment form", () => {
  const form = document.getElementById("enrollForm");
  const imageInput = document.getElementById("imageUpload");
  const previewContainer = document.getElementById("previewContainer");
  const successMessage = document.getElementById("successMessage");
  const errorMsg = document.getElementById("errorMsg");

  if (!daRequire({ enrollForm: form, imageUpload: imageInput, previewContainer, successMessage, errorMsg }, "Enrolment form")) return;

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

    if (!file.type.startsWith("image/")) {
      errorMsg.textContent = "❌ Only image files can be uploaded.";
      this.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {
      uploadedImages.push(file);

      const img = document.createElement("img");
      img.src = e.target.result;
      img.alt = file.name;
      img.style.animationDelay = `${uploadedImages.length * 0.1}s`;
      previewContainer.appendChild(img);
    };

    // A failed/aborted read used to leave the user with no preview and no message.
    reader.onerror = function () {
      daWarn(`Could not read "${file.name}".`, reader.error);
      errorMsg.textContent = `❌ Could not read "${file.name}". Please try another image.`;
    };

    reader.onabort = function () {
      errorMsg.textContent = `❌ Upload of "${file.name}" was cancelled.`;
    };

    try {
      reader.readAsDataURL(file);
    } catch (error) {
      daWarn(`Could not start reading "${file.name}".`, error);
      errorMsg.textContent = `❌ Could not read "${file.name}". Please try another image.`;
    }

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
});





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























